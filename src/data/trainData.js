import { SHINKANSEN_STATIONS, SHINKANSEN_ROUTES } from './shinkansen_data.js';
import {
    YAMANOTE_STATIONS,
    JOBAN_STATIONS,
    SOBU_STATIONS,
    SOBU_MAIN_STATIONS,
    JR_EAST_ROUTES
} from './jr_east_data.js';
import { METRO_STATIONS, METRO_ROUTES } from './metro_data.js';
import { CHUO_RAPID_STATIONS, CHUO_MAIN_STATIONS, CHUO_ROUTES } from './chuo_data.js';
import { KINTETSU_STATIONS, KINTETSU_ROUTES } from './kintetsu_data.js';
import { YOSAN_STATIONS, YOSAN_ROUTES } from './yosan_data.js';
import { KOTOKU_STATIONS, KOTOKU_ROUTES } from './kotoku_data.js';
import { DOSAN_STATIONS, DOSAN_ROUTES } from './dosan_data.js';
import { NIPPO_STATIONS, NIPPO_ROUTES } from './nippo_data.js';

import {
    JR_WEST_STATIONS,
    JR_WEST_ROUTES
} from './jr_west_data.js';
import { KANSAI_PRIVATE_STATIONS, KANSAI_PRIVATE_ROUTES } from './kansai_private_data.js';
import { NAGOYA_STATIONS, NAGOYA_ROUTES } from './nagoya_data.js';
import { KYOTO_METRO_STATIONS, KYOTO_METRO_ROUTES } from './kyoto_metro_data.js';
import { JR_WEST_MAIN_STATIONS, JR_WEST_MAIN_ROUTES } from './jr_west_main_lines.js';
import { KYUSHU_STATIONS, KYUSHU_ROUTES } from './kyushu_data.js';
import { TOKAIDO_STATIONS, TOKAIDO_ROUTES } from './tokaido_data.js';
import { NANKAI_STATIONS, NANKAI_ROUTES } from './nankai_data.js';
import GENERATED_SHOP_DATA from './generated_shop_data.json';

// Main Station Data Aggregation
export const STATIONS = {};

// Merge all stations
// Smart Merge Function
const mergeStations = (...sources) => {
    const target = {};
    sources.forEach(source => {
        if (!source) return;
        Object.keys(source).forEach(key => {
            const existing = target[key];
            const incoming = source[key];

            if (!existing) {
                target[key] = { ...incoming }; // Shallow copy to protect source
            } else {
                // Merge Data
                // 1. Preserve Name/Coords/IDs (Incoming takes precedence usually, or keep existing if incoming is partial? 
                //    Let's assume incoming might be a "stub" (e.g. JR West defining Osaka without Shop), 
                //    so we only overwrite if incoming has real data? 
                //    Actually, let's merge specific fields carefully.

                // ID, Name, NameJp: Incoming wins
                if (incoming.id) target[key].id = incoming.id;
                if (incoming.name) target[key].name = incoming.name;
                if (incoming.nameJp) target[key].nameJp = incoming.nameJp;
                if (incoming.km !== undefined) target[key].km = incoming.km; // Be careful with 0
                if (incoming.lat) target[key].lat = incoming.lat;
                if (incoming.lng) target[key].lng = incoming.lng;
                if (incoming.linkedStation) target[key].linkedStation = incoming.linkedStation;

                // 2. Arrays (Merge & Dedupe): transfer, shop
                if (incoming.transfer) {
                    const existingTransfer = existing.transfer || [];
                    const newTransfer = [...new Set([...existingTransfer, ...incoming.transfer])];
                    target[key].transfer = newTransfer;
                }

                if (incoming.shop) {
                    // Overwrite shop data (Authoritative source wins, especially for CSV imports)
                    // If users want to manage shops via CSV, the CSV should replace hardcoded defaults.
                    target[key].shop = [...incoming.shop];
                }
            }
        });
    });
    return target;
};

// Helper to strip hardcoded shop data (force Spreadsheet management)
const stripShop = (source) => {
    if (!source) return source;
    const clean = {};
    Object.keys(source).forEach(key => {
        const { shop, ...rest } = source[key];
        clean[key] = rest;
    });
    return clean;
};

// Merge all stations
// We strip hardcoded 'shop' data from all sources EXCEPT GENERATED_SHOP_DATA
// to ensure the Spreadsheet is the single source of truth for items.
Object.assign(STATIONS, mergeStations(
    stripShop(SHINKANSEN_STATIONS),
    stripShop(YAMANOTE_STATIONS),
    stripShop(JOBAN_STATIONS),
    stripShop(SOBU_STATIONS),
    stripShop(SOBU_MAIN_STATIONS),
    stripShop(CHUO_RAPID_STATIONS),
    stripShop(CHUO_MAIN_STATIONS),
    stripShop(JR_WEST_STATIONS),
    stripShop(METRO_STATIONS),
    stripShop(KINTETSU_STATIONS),
    stripShop(KANSAI_PRIVATE_STATIONS),
    stripShop(NAGOYA_STATIONS),
    stripShop(KYOTO_METRO_STATIONS),
    stripShop(JR_WEST_MAIN_STATIONS),
    stripShop(KYUSHU_STATIONS),
    stripShop(YOSAN_STATIONS),
    stripShop(KOTOKU_STATIONS),
    stripShop(DOSAN_STATIONS),
    stripShop(NIPPO_STATIONS),
    stripShop(TOKAIDO_STATIONS),
    stripShop(NANKAI_STATIONS),
    GENERATED_SHOP_DATA
));

// Main Route Data Aggregation
export const ROUTES = [
    ...SHINKANSEN_ROUTES,
    ...JR_EAST_ROUTES,
    ...JR_WEST_ROUTES,
    ...JR_WEST_MAIN_ROUTES,
    ...METRO_ROUTES,
    ...KANSAI_PRIVATE_ROUTES,
    ...NAGOYA_ROUTES,
    ...KYOTO_METRO_ROUTES,
    ...CHUO_ROUTES,
    ...KINTETSU_ROUTES,
    ...YOSAN_ROUTES,
    ...KOTOKU_ROUTES,
    ...DOSAN_ROUTES,
    ...NIPPO_ROUTES,
    ...KYUSHU_ROUTES,
    ...KYUSHU_ROUTES,
    ...TOKAIDO_ROUTES,
    ...NANKAI_ROUTES
];

// Helper: Scenery Types (Preserved)
export const SCENERY_TYPES = {
    city: { bg: 'bg-slate-800', objects: ['building', 'neon'] },
    nature: { bg: 'bg-green-900', objects: ['mountain', 'tree'] },
    city_nature: { bg: 'bg-slate-700', objects: ['house', 'field'] },
};
