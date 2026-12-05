"""
Convert the app's PNG/JPG images to WebP, shrinking each one to the size the
app actually draws it at, then point constants/images.ts at the new files.

Why shrink as well as convert?
  WebP only makes the *file* smaller. Before drawing, the phone decodes an
  image into raw pixels, and that memory depends on pixel size, not format:
  a 1254x1254 icon costs ~6 MB whether it is PNG or WebP. Shrinking it to
  ~3x its on-screen size (a 48pt icon -> 144-256px) is what makes scrolling
  smooth.

Needs only Python 3 and ffmpeg/ffprobe (with libwebp) - no pip packages.

Usage (from the project root):
  py scripts/convert-images-to-webp.py            # convert + update imports
  py scripts/convert-images-to-webp.py --dry-run  # only print the plan

Each source file becomes <same folder>/<same name>.webp and the original is
deleted. Re-running is safe: files already converted are skipped.
"""

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
IMAGES_TS = ROOT / "constants" / "images.ts"
APP_JSON = ROOT / "app.json"

QUALITY = 88  # WebP quality 0-100. 85-90 looks the same as the source.

# Longest side, in pixels, per image group. Roughly 3x the biggest size the
# app draws the image at (phones draw 1pt as 3px). Images already smaller
# are never enlarged. First matching rule wins. Paths are relative to assets/.
SIZE_RULES = [
    # Small icons and badges (drawn at 72pt or less)
    (r"^chemistry-icons/", 256),
    (r"^pooltonic-ui/pooltonic-logo-full-light\.", 640),   # logo, ~160pt wide
    (r"^pooltonic-ui/pooltonic-(measurements-known|help)\.", 512),  # pool-size method cards
    (r"^pooltonic-ui/", 256),                               # tab bar + small UI icons
    (r"^dashboard-images/pool_summary_illustration\.", 512),
    (r"^dashboard-images/", 256),
    (r"^onboardin-screen-images/screen_07_equipment_basics\.", 1440),  # full-screen background
    (r"^onboardin-screen-images/", 256),
    (r"^pool-reading-images/(test_strips|pool-backyard)\.", 1200),     # full-width photos
    (r"^pool-reading-images/", 256),
    (r"^equipment-basic-images/(filter|pump)_", 1080),      # "See examples" modal, full width
    (r"^equipment-basic-images/", 256),
    (r"^poolbasicsimages/poolwise_remaining_ui_assets_pngs/", 128),   # 22pt check badges
    (r"^poolbasicsimages/", 320),                           # 86pt option cards
    (r"^pool-basics-v2/", 320),
    (r"^pool-surface-images/", 1080),                       # full-width hero on the Pool tab
    (r"^cleaning-setup-images/", 1080),                     # full-width hero on the Pool tab
    (r"^test-strips/", 320),                                # brand list, 40x48pt
    (r"^welcome/pooltonic_(button_)?gradient\.", 1080),     # stretched across the screen
    (r"^welcome/pooltonic_home_image\.", 1920),             # full-screen background
    (r"^welcome/pooltonic_stars\.", 320),                   # ~100pt wide
    (r"^welcome/", 256),
    (r"^graphics/PoolTonic-Set-Reminder", 256),
    # Everything else under graphics/ is already small (720px or less).
]

SOURCE_EXTENSIONS = {".png", ".jpg", ".jpeg"}


def find_tool(name):
    """ffmpeg/ffprobe from PATH, or D:\\ffmpeg as a fallback."""
    found = shutil.which(name)
    if found:
        return found
    fallback = Path("D:/ffmpeg") / f"{name}.exe"
    if fallback.exists():
        return str(fallback)
    sys.exit(f"Could not find {name}. Install ffmpeg or add it to PATH.")


FFMPEG = find_tool("ffmpeg")
FFPROBE = find_tool("ffprobe")


def rel(path):
    return path.relative_to(ASSETS).as_posix()


def imported_paths():
    """Asset paths (relative to assets/) imported in constants/images.ts."""
    text = IMAGES_TS.read_text(encoding="utf-8")
    return set(re.findall(r"""from ['"]\.\./assets/([^'"]+)['"]""", text))


def app_json_paths():
    """Images app.json points at (app icon, splash, favicon). Expo needs these as PNG."""
    text = APP_JSON.read_text(encoding="utf-8")
    return set(re.findall(r'"\./assets/([^"]+)"', text))


def max_side_for(path_in_assets):
    for pattern, size in SIZE_RULES:
        if re.search(pattern, path_in_assets):
            return size
    return None  # no rule: convert at the original size


def image_size(path):
    out = subprocess.run(
        [FFPROBE, "-v", "error", "-select_streams", "v:0",
         "-show_entries", "stream=width,height", "-of", "json", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout
    stream = json.loads(out)["streams"][0]
    return stream["width"], stream["height"]


def target_size(width, height, max_side):
    if max_side is None or max(width, height) <= max_side:
        return width, height
    ratio = max_side / max(width, height)
    return max(1, round(width * ratio)), max(1, round(height * ratio))


def convert(source, dest, width, height, keep_alpha):
    command = [
        FFMPEG, "-v", "error", "-y", "-i", str(source),
        "-vf", f"scale={width}:{height}:flags=lanczos",
        "-frames:v", "1",
        "-c:v", "libwebp", "-quality", str(QUALITY), "-compression_level", "6",
        # PNGs can have transparency, so keep an alpha channel for them.
        "-pix_fmt", "yuva420p" if keep_alpha else "yuv420p",
        str(dest),
    ]
    subprocess.run(command, check=True)


def update_images_ts():
    """Point every import whose file became .webp at the new file."""
    text = IMAGES_TS.read_text(encoding="utf-8")
    changed = 0

    def swap(match):
        nonlocal changed
        path = match.group(2)
        source = ASSETS / path
        webp = source.with_suffix(".webp")
        if source.suffix.lower() in SOURCE_EXTENSIONS and not source.exists() and webp.exists():
            changed += 1
            return f"{match.group(1)}{Path(path).with_suffix('.webp').as_posix()}{match.group(3)}"
        return match.group(0)

    text = re.sub(r"""(from ['"]\.\./assets/)([^'"]+)(['"])""", swap, text)
    IMAGES_TS.write_text(text, encoding="utf-8")
    return changed


def main():
    dry_run = "--dry-run" in sys.argv
    imported = imported_paths()
    keep_as_png = app_json_paths()

    sources = sorted(
        p for p in ASSETS.rglob("*")
        if p.is_file()
        and p.suffix.lower() in SOURCE_EXTENSIONS
        # "__MACOSX/._name.png" files are macOS zip leftovers, not real images.
        and "__MACOSX" not in p.parts
        and not p.name.startswith("._")
    )

    total_before = total_after = 0
    for source in sources:
        path = rel(source)
        if path in keep_as_png:
            print(f"keep   {path}  (used by app.json, must stay PNG)")
            continue

        is_png = source.suffix.lower() == ".png"
        # JPGs are only converted when the app uses them; PNGs always are.
        if not is_png and path not in imported:
            continue

        dest = source.with_suffix(".webp")
        if dest.exists():
            print(f"skip   {path}  ({dest.name} already exists)")
            continue

        width, height = image_size(source)
        # Only images the app draws get resized; design references keep their size.
        max_side = max_side_for(path) if path in imported else None
        new_width, new_height = target_size(width, height, max_side)
        size_note = f"{width}x{height} -> {new_width}x{new_height}"

        if dry_run:
            print(f"plan   {path}  {size_note}")
            continue

        convert(source, dest, new_width, new_height, keep_alpha=is_png)
        before, after = source.stat().st_size, dest.stat().st_size
        total_before += before
        total_after += after
        source.unlink()
        print(f"done   {path}  {size_note}  {before // 1024} KB -> {after // 1024} KB")

    if dry_run:
        return

    changed = update_images_ts()
    print(f"\nTotal: {total_before / 1048576:.1f} MB -> {total_after / 1048576:.1f} MB")
    print(f"Updated {changed} imports in constants/images.ts")


if __name__ == "__main__":
    main()
