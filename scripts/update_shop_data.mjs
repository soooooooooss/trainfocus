
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Default URL removed as we are switching to local CSV workflow
const SHEET_CSV_URL = '';

const OUTPUT_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data/generated_shop_data.json');

async function fetchShopData(url) {
    if (!url) return {};
    // ... rest of fetch logic ...
    if (url.includes('EXAMPLE_PLACEHOLDER')) {
        console.warn('⚠️  Please update SHEET_CSV_URL in scripts/update_shop_data.mjs with your Google Sheet CSV URL.');
        return {};
    }

    console.log(`Fetching shop data from: ${url}`);
    const urlWithGid = url.includes('gid=') ? url : url + '&gid=0';
    try {
        const response = await fetch(urlWithGid, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });
        console.log(`Response Status: ${response.status}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch CSV: ${response.statusText}`);
        }
        const csvText = await response.text();
        return parseCSV(csvText);
    } catch (error) {
        console.error('Error fetching data:', error);
        return {};
    }
}

function parseCSV(csvText) {
    const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length < 2) return {};

    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    const data = {};

    // Map headers to indices
    const idx = {
        stationId: headers.findIndex(h => h.toLowerCase() === 'stationid'),
        itemId: headers.findIndex(h => h.toLowerCase() === 'itemid'),
        itemName: headers.findIndex(h => h.toLowerCase() === 'name'), // standard
        price: headers.findIndex(h => h.toLowerCase() === 'price'),
        type: headers.findIndex(h => h.toLowerCase() === 'type'),
        description: headers.findIndex(h => h.toLowerCase() === 'description'),
        image: headers.findIndex(h => h.toLowerCase() === 'image')
    };

    // Fallback for itemName header variants
    if (idx.itemName === -1) {
        idx.itemName = headers.findIndex(h => h.toLowerCase().includes('itemname') || h.toLowerCase() === '商品名' || h.toLowerCase() === '名称');
    }
    // Fallback for stationId header variants
    if (idx.stationId === -1) {
        idx.stationId = headers.findIndex(h => h.toLowerCase() === 'id' || h.toLowerCase() === '駅id');
    }

    if (idx.stationId === -1) {
        console.error('Missing required column: stationId');
        return {};
    }

    let sortCounter = 0;

    for (let i = 1; i < lines.length; i++) {
        const row = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));

        const stationId = row[idx.stationId];
        // If itemName is missing/empty, skip (assume it's a placeholder row)
        const name = idx.itemName !== -1 ? row[idx.itemName] : '';

        if (!stationId) continue;

        if (!data[stationId]) {
            data[stationId] = {
                shop: [],
                sortIndex: sortCounter++ // Capture CSV order
            };
        }

        // If itemName is missing/empty, just register the station and continue (for sort order)
        if (!name) continue;

        let itemId = idx.itemId !== -1 ? row[idx.itemId] : '';
        // Auto-generate ID if missing
        if (!itemId) {
            // Use stationId + simple hash of name to be somewhat deterministic but unique enough
            const nameHash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
            itemId = `${stationId}_${nameHash}`;
        }

        const item = {
            id: itemId,
            name: name,
            price: (idx.price !== -1 && parseInt(row[idx.price])) || 1000,
            type: (idx.type !== -1 && row[idx.type]) || 'souvenir',
            description: (idx.description !== -1 && row[idx.description]) || '',
            image: (idx.image !== -1 && row[idx.image]) || ''
        };

        data[stationId].shop.push(item);
    }

    return data;
}

// Allow URL override via command line argument
const targetUrl = process.argv.find(arg => arg.startsWith('http')) || SHEET_CSV_URL;
// Default to local if no URL is provided
const useLocal = process.argv.includes('--local') || !targetUrl;

(async () => {
    let shopData = {};

    // 0. If --local flag is present, try local files first
    if (useLocal) {
        console.log('🔹 Forced local mode.');
        const localTemplatePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_master_template.csv');
        const localCsvPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_data.csv');

        if (fs.existsSync(localTemplatePath)) {
            console.log(`Scanning local template: ${localTemplatePath}`);
            const localCsv = fs.readFileSync(localTemplatePath, 'utf-8');
            shopData = parseCSV(localCsv);
        } else if (fs.existsSync(localCsvPath)) {
            console.log(`Scanning local csv: ${localCsvPath}`);
            const localCsv = fs.readFileSync(localCsvPath, 'utf-8');
            shopData = parseCSV(localCsv);
        } else {
            console.error('❌ --local flag used but no local CSV found.');
        }
    }

    // 1. Try fetching from URL (if not already found locally)
    if (Object.keys(shopData).length === 0) {
        const fetchedData = await fetchShopData(targetUrl);
        if (Object.keys(fetchedData).length > 0) {
            shopData = fetchedData;
        }
    }

    // 2. Fallback: Try reading strictly local shop_data.csv OR template (if URL failed and not already loaded)
    if (Object.keys(shopData).length === 0) {
        const localTemplatePath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_master_template.csv');
        const localCsvPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../shop_data.csv');

        if (fs.existsSync(localTemplatePath)) {
            console.log(`⚠️  Fetch failed. Falling back to template: ${localTemplatePath}`);
            const localCsv = fs.readFileSync(localTemplatePath, 'utf-8');
            shopData = parseCSV(localCsv);
        } else if (fs.existsSync(localCsvPath)) {
            console.log(`⚠️  Fetch failed. Falling back to local file: ${localCsvPath}`);
            const localCsv = fs.readFileSync(localCsvPath, 'utf-8');
            shopData = parseCSV(localCsv);
        } else {
            console.warn('⚠️  No data fetched and no local CSV found.');
            console.warn('   Please check the Google Sheet URL permissions (Publish to Web -> CSV),');
            console.warn('   OR manually download the CSV as "shop_data.csv" in the project root.');
        }
    }

    if (Object.keys(shopData).length > 0) {
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(shopData, null, 2));
        console.log(`✅ Shop data updated and saved to ${OUTPUT_FILE}`);
        console.log(`   Total Stations with Shops: ${Object.keys(shopData).length}`);
    } else {
        console.error('❌ Failed to update shop data.');
    }
})();
