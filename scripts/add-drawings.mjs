// Copies the exported drawings that the app does not have yet and registers them in constants/images.ts.
// Usage (from the project root): node scripts/add-drawings.mjs <drawingsDir>
import fs from 'node:fs';
import path from 'node:path';

const [drawingsDir] = process.argv.slice(2);
const learn = new Set(fs.readdirSync('assets/graphics/learn/diagrams').map((f) => f.replace(/\.webp$/, '')));
const target = 'assets/problems/drawings';
fs.mkdirSync(target, { recursive: true });

const names = fs
    .readdirSync(drawingsDir)
    .map((f) => f.replace(/\.webp$/, ''))
    .filter((file) => file.includes('-') || !learn.has(file))
    .sort();

// 'heater-alert' → problemDrawingHeater_alert, so it cannot clash with the drawing 'heaterAlert'.
const ident = (file) => 'problemDrawing' + file[0].toUpperCase() + file.slice(1).replace('-', '_');
const imports = [];
const entries = [];
for (const file of names) {
    fs.copyFileSync(path.join(drawingsDir, file + '.webp'), path.join(target, file + '.webp'));
    imports.push(`import ${ident(file)} from '../assets/problems/drawings/${file}.webp';`);
    entries.push(`    '${file.replace('-', ':')}': ${ident(file)},`);
}

const file = 'constants/images.ts';
const eol = fs.readFileSync(file, 'utf8').includes('\r\n') ? '\r\n' : '\n';
let src = fs.readFileSync(file, 'utf8');
const lastProblemImport = "import problemWhiteMaterialProductGrains from '../assets/problems/white-material/product-grains.webp';";
if (!src.includes(lastProblemImport)) throw new Error('anchor import not found');
src = src.replace(lastProblemImport, lastProblemImport + eol + imports.join(eol));
src = src.trimEnd() + eol + eol +
    '/** Sibling drawings exported as images, keyed by drawing name such as `pump:off` (scripts/export-drawings.mjs). */' + eol +
    'export const problemDrawings: Record<string, ImageSourcePropType> = {' + eol + entries.join(eol) + eol + '};' + eol;
fs.writeFileSync(file, src);
console.log(`copied ${names.length} drawings, added ${imports.length} imports`);
