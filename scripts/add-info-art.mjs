// Copies the info card pictures into the project and registers them in constants/images.ts.
// Usage (from the project root): node scripts/add-info-art.mjs <infoArtDir>
import fs from 'node:fs';
import path from 'node:path';

const [artDir] = process.argv.slice(2);
const target = 'assets/problems/info-cards';
fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

const files = fs.readdirSync(artDir).map((f) => f.replace(/\.webp$/, '')).sort();
const imports = [];
const entries = [];
for (const file of files) {
    // 'bucket-test~art~es' → key 'bucket-test:art:es', identifier infoCardArt_bucket_test_art_es
    const ident = 'infoCardArt_' + file.replace(/[-~]/g, '_');
    fs.copyFileSync(path.join(artDir, file + '.webp'), path.join(target, file + '.webp'));
    imports.push(`import ${ident} from '../assets/problems/info-cards/${file}.webp';`);
    entries.push(`    '${file.replaceAll('~', ':')}': ${ident},`);
}
const ids = imports.map((line) => line.split(' ')[1]);
if (new Set(ids).size !== ids.length) throw new Error('duplicate identifiers');

const file = 'constants/images.ts';
let src = fs.readFileSync(file, 'utf8');
const eol = src.includes('\r\n') ? '\r\n' : '\n';
if (src.includes('infoCardArt_')) throw new Error('info card pictures are already registered');
const anchor = "import problemWhiteMaterialProductGrains from '../assets/problems/white-material/product-grains.webp';";
if (!src.includes(anchor)) throw new Error('anchor import not found');
src = src.replace(anchor, anchor + eol + imports.join(eol));
src = src.trimEnd() + eol + eol +
    '/**' + eol +
    ' * Pictures inside the Solve Visible Problems "Learn more" cards, exported from the sibling at phone width.' + eol +
    " * Keyed by card and part: 'bucket-test:art' (top picture) or 'which-basket:0' (block 0). A ':es' key is the Spanish version." + eol +
    ' */' + eol +
    'export const infoCardImages: Record<string, ImageSourcePropType> = {' + eol + entries.join(eol) + eol + '};' + eol;
fs.writeFileSync(file, src);
console.log(`copied ${files.length} pictures`);
