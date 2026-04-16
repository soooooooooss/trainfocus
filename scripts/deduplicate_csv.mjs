import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const CSV_PATH = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_master_template.csv');

function deduplicate() {
    console.log(`Reading ${CSV_PATH}...`);
    const content = fs.readFileSync(CSV_PATH, 'utf-8');
    const lines = content.split(/\r?\n/).filter(line => line.trim() !== '');

    if (lines.length < 2) return;

    const header = lines[0];
    const dataLines = lines.slice(1);
    const seenIds = new Set();
    const uniqueLines = [];
    let duplicates = 0;

    uniqueLines.push(header);

    for (const line of dataLines) {
        const parts = line.split(',');
        const stationId = parts[0].trim();

        if (!stationId) continue;

        if (seenIds.has(stationId)) {
            console.log(`Duplicate found and removed: ${stationId}`);
            duplicates++;
        } else {
            seenIds.add(stationId);
            uniqueLines.push(line);
        }
    }

    if (duplicates > 0) {
        fs.writeFileSync(CSV_PATH, uniqueLines.join('\n'));
        console.log(`✅ Removed ${duplicates} duplicates. Saved to ${CSV_PATH}.`);
    } else {
        console.log('✨ No duplicates found.');
    }
}

deduplicate();
