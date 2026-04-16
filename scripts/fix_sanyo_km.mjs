
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const targetFile = path.resolve(__dirname, '../src/data/jr_west_main_lines.js');

const OFFSET = 640.5; // Himeji distance from Tokyo

let content = fs.readFileSync(targetFile, 'utf8');

// Regex to find "km: X.X" or "km: X"
// We only want to touch the numbers in the station definitions
const fixedContent = content.replace(/km:\s*(\d+(\.\d+)?)/g, (match, p1) => {
    const oldKm = parseFloat(p1);
    // Agaho is 4.6. We check if it's "small" enough to be a relative distance.
    // Shimata is 337.8. 
    // Shin-Yamaguchi is ~400.
    // If we run this twice, we don't want to re-add.
    // Himeji (640) + 400 = 1040.
    // If value is > 600, likely already fixed.
    if (oldKm > 600) return match;

    // Formatting to 1 decimal place
    const newKm = (oldKm + OFFSET).toFixed(1);
    return `km: ${newKm}`;
});

fs.writeFileSync(targetFile, fixedContent, 'utf8');
console.log(`Updated km values in ${targetFile} by adding ${OFFSET}`);
