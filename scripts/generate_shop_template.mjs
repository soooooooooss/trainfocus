
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const REF_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../station_reference.csv');
const OUTPUT_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_master_template.csv');

if (!fs.existsSync(REF_FILE)) {
    console.error('station_reference.csv not found. Run generate_station_reference.mjs first.');
    process.exit(1);
}

const csvContent = fs.readFileSync(REF_FILE, 'utf-8');
const lines = csvContent.split('\n');

// Header: stationId,nameJp,itemId,name,price,type,description
const newHeader = 'stationId,nameJp,itemId,name,price,type,description,image';
const newLines = [newHeader];

// Skip original header (line 0)
for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // ref csv: stationId,nameJp,sourceFile
    // We only need first two cols
    const cols = line.split(',');
    if (cols.length < 2) continue;

    const stationId = cols[0];
    const nameJp = cols[1];

    // Append empty commas for the other columns
    newLines.push(`${stationId},${nameJp},,,,,,`);
}

fs.writeFileSync(OUTPUT_FILE, newLines.join('\n'));
console.log(`Generated template to ${OUTPUT_FILE}`);
