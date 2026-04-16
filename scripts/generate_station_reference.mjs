
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data');
const OUTPUT_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../station_reference.csv');

// Regex to find station definitions: key: { id: '...', nameJp: '...' ... }
// Assuming format: key: { ... id: 'foo', ... nameJp: 'bar', ... } or similar
const stationRegex = /id:\s*'([^']+)',.*?nameJp:\s*'([^']+)'/s;
// But regex across multiline is tricky if not constructed carefully.
// A simpler tailored regex for single lines (most data is single line):
const simpleRegex = /id:\s*'([^']+)',\s*name:\s*'[^']+',\s*nameJp:\s*'([^']+)'/;

// Function to scan files
function scanFiles() {
    const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('_data.js') || f.endsWith('main_lines.js'));
    const stations = [];

    files.forEach(file => {
        const content = fs.readFileSync(path.join(DATA_DIR, file), 'utf-8');
        const lines = content.split('\n');

        lines.forEach(line => {
            const match = simpleRegex.exec(line);
            if (match) {
                const id = match[1];
                const nameJp = match[2];
                stations.push({ id, nameJp, file });
            }
        });
    });

    return stations;
}

const stations = scanFiles();
// Sort by ID for readability
stations.sort((a, b) => a.id.localeCompare(b.id));

const csvContent = 'stationId,nameJp,sourceFile\n' +
    stations.map(s => `${s.id},${s.nameJp},${s.file}`).join('\n');

fs.writeFileSync(OUTPUT_FILE, csvContent);
console.log(`Generated reference with ${stations.length} stations to ${OUTPUT_FILE}`);
