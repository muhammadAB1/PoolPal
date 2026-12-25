#!/usr/bin/env python3
"""Read-only, offline source inventory. Python 3.11+. Prints metadata JSON only."""
import json
import re
import sys
import tomllib
from pathlib import Path

# Direct literal calls only. Excludes Array.from and comments where possible.
TABLE = re.compile(r"(?<!Array)\.from\(\s*(['\"])([a-z_][a-z0-9_]*)\1\s*\)")
OP = re.compile(r"\s*\.\s*(select|insert|update|upsert|delete)\s*\(")
INVOKE = re.compile(r"\.functions\.invoke\(\s*(['\"])([a-z0-9_-]+)\1")
ENV = re.compile(r"(?:process\.env\.([A-Z_][A-Z_0-9]*)|Deno\.env\.get\(\s*[\"']([A-Z_][A-Z_0-9]*)[\"']\s*\))")
ROOTS = ("app", "components", "data", "hooks", "lib", "providers", "store", "supabase/functions")
SUFFIXES = {".ts", ".tsx", ".js", ".jsx", ".mjs"}
EXPECTED = {"profiles","pools","test_reading","test_strips","problem_cases","checklists","ask_chats","ask_messages","lesson_progress"}

def collect(root: Path):
    if not (root / "package.json").is_file() or not (root / "supabase/config.toml").is_file():
        raise ValueError("Expected the Pool Tonic project folder with package.json and supabase/config.toml")
    rows = []
    env = set()
    invokes = set()
    scanned = set()
    for folder in ROOTS:
        for f in sorted((root / folder).rglob("*")):
            if not f.is_file() or f.is_symlink() or f.suffix not in SUFFIXES:
                continue
            # Refuse symlinked parent paths escaping root.
            f.resolve().relative_to(root)
            text = f.read_text(encoding="utf-8", errors="replace")
            rel = f.relative_to(root).as_posix()
            scanned.add(rel)
            for m in TABLE.finditer(text):
                op = OP.match(text, m.end())
                rows.append({"table": m.group(2), "path": rel, "line": text.count("\n",0,m.start())+1,
                             "operation_hint": op.group(1) if op else "indirect/inspect"})
            for m in ENV.finditer(text):
                env.add((rel, m.group(1) or m.group(2)))
            for m in INVOKE.finditer(text):
                invokes.add((rel,m.group(2)))
    funcs_dir=root / "supabase/functions"
    config=tomllib.loads((root/"supabase/config.toml").read_text())
    funcs=[]
    for name,entry in sorted(config.get("functions",{}).items()):
        path=entry.get("entrypoint","")
        rel=(root/"supabase"/path).resolve()
        try: rel.relative_to(root)
        except ValueError: present=False
        else: present=bool(path) and rel.is_file()
        import_map=entry.get("import_map","")
        imp=(root/"supabase"/import_map).resolve()
        try: imp.relative_to(root)
        except ValueError: imp_present=False
        else: imp_present=bool(import_map) and imp.is_file()
        funcs.append({"function":name, "enabled":entry.get("enabled"),
                      "verify_jwt":entry.get("verify_jwt"),"entrypoint_present":present,
                      "import_map_present":imp_present})
    pkg=json.loads((root/"package.json").read_text())
    scripts=pkg.get("scripts",{})
    tables=sorted({x["table"] for x in rows})
    return {
        "source_files_scanned":len(scanned),
        "tables":tables,
        "expected_tables_not_found":sorted(EXPECTED-set(tables)),
        "references":sorted(rows,key=lambda x:(x["table"],x["path"],x["line"])),
        "edge_functions_config":funcs,
        "edge_functions_index_files":sorted(f.parent.name for f in funcs_dir.glob("*/index.ts")),
        "client_function_invokes":[{"path":p,"function":n} for p,n in sorted(invokes)],
        "environment_variable_names_only":[{"path":p,"name":n} for p,n in sorted(env)],
        "sql_migrations":len(list((root/"supabase/migrations").glob("*.sql"))),
        "sql_tests":len(list((root/"supabase/tests").rglob("*.sql"))),
        "package_script_names":sorted(scripts),
        "reset_project_target_present":(root/"scripts/reset-project.js").is_file(),
        "pnpm_lock_present":(root/"pnpm-lock.yaml").is_file(),
        "deno_locks":sum(1 for x in funcs_dir.rglob("deno.lock") if x.is_file()),
        "github_workflows":sum(1 for x in (root/".github/workflows").glob("*.y*ml") if x.is_file()),
        "limits":"Literal source references and local config only. Dynamic calls, actual schema, deployed functions, credentials and policy enforcement are unverified. No source strings or environment values are emitted."
    }
if __name__=="__main__":
    if len(sys.argv)!=2:
        raise SystemExit("Usage: python3 scan_backend.py /path/to/PoolPal-main")
    print(json.dumps(collect(Path(sys.argv[1]).resolve()),indent=2,ensure_ascii=True))
