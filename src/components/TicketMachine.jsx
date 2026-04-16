import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, MapPin, Receipt, Volume2, VolumeX } from 'lucide-react';
import AdBanner from './AdBanner';
import { ROUTES, STATIONS } from '../data/trainData';
import Ticket from './Ticket';
import { motion } from 'framer-motion';
import { formatDuration } from '../utils/formatting';

const TicketMachine = ({ onTicketPurchase, selectedRouteId, onBack, currentStationId }) => {
    // Resume from current station
    const lastStationId = currentStationId || localStorage.getItem('currentStationId');
    const scrollRef = useRef(null);

    // Find Route object first
    const route = ROUTES.find(r => r.id === selectedRouteId) || ROUTES[0];
    const stations = route.stations.map(id => STATIONS[id]);

    // Determine starting station: Direct match or Transfer match
    let startStationId = null;
    if (lastStationId) {
        if (route.stations.includes(lastStationId)) {
            startStationId = lastStationId;
        } else {
            // Check for linked stations (e.g. Meiji-jingumae -> Harajuku)
            const lastStation = STATIONS[lastStationId];
            if (lastStation?.linkedStation && route.stations.includes(lastStation.linkedStation)) {
                startStationId = lastStation.linkedStation;
            } else if (lastStation && lastStation.transfer) {
                // Check for transfers (e.g. Shijo -> Karasuma)
                const transferTarget = lastStation.transfer.find(tid => route.stations.includes(tid));
                if (transferTarget) {
                    startStationId = transferTarget;
                }
            }
        }
    }

    // If resuming, start at 'destination', otherwise 'departure'
    const initialStep = startStationId ? 'destination' : 'departure';

    const [step, setStep] = useState(initialStep); // 'departure' | 'destination' | 'confirm'
    const [departureStationId, setDepartureStationId] = useState(startStationId);
    const [destinationStationId, setDestinationStationId] = useState(null);

    // Reset scroll on step change
    useEffect(() => {
        // Reset internal scroll container
        if (scrollRef.current) {
            scrollRef.current.scrollTop = 0;
        }
        // Reset window scroll (mobile browser chrome often saves this)
        window.scrollTo(0, 0);
    }, [step]);

    // "Midori" Colors
    const JR_GREEN = '#00ac6b';
    const BG_GRAY = '#e6e6e6';
    const BTN_SHADOW = '#999';

    const handleStationSelect = (stationId) => {
        // Blur to prevent browser from scrolling to keep focus on a button that might move/disappear
        if (document.activeElement) {
            document.activeElement.blur();
        }

        if (step === 'departure') {
            setDepartureStationId(stationId);
            setStep('destination');
        } else if (step === 'destination') {
            setDestinationStationId(stationId);
            setStep('confirm');
        }
    };

    const getJourneyData = () => {
        if (!departureStationId || !destinationStationId) return null;
        const from = STATIONS[departureStationId];
        const to = STATIONS[destinationStationId];

        let fromKm = from.km;
        let toKm = to.km;

        if (selectedRouteId === 'tokaido_shinkansen' || selectedRouteId === 'sanyo_shinkansen') {
            // Override Reused Stations (Kyoto/Shin-Osaka are overwritten by local/subway lines)
            const overrides = {
                tokyo: 0.0,
                shinagawa: 6.8,
                shin_yokohama: 28.8,
                nagoya: 366.0,
                kyoto: 513.6,
                shin_osaka: 552.6
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'karasuma_line') {
            if (from.id === 'kyoto') fromKm = 10.3;
            if (to.id === 'kyoto') toKm = 10.3;
        } else if (selectedRouteId === 'sakura_dori_line') {
            if (from.id === 'nagoya') fromKm = 0.9;
            if (to.id === 'nagoya') toKm = 0.9;
        } else if (selectedRouteId === 'meijo_line') {
            // Override shared Sakura-dori stations to Meijo scale
            // Hisaya-odori: Between Sakae(3.0) and Shiyakusho(4.3) -> approx 3.7
            if (from.id === 'hisaya_odori') fromKm = 3.7;
            if (to.id === 'hisaya_odori') toKm = 3.7;
            // Aratamabashi: Between Mizuho Undojo Higashi(19.5) and Myohoin(21.4) -> approx 20.4
            if (from.id === 'aratamabashi') fromKm = 20.4;
            if (to.id === 'aratamabashi') toKm = 20.4;
        } else if (['tohoku_shinkansen', 'joetsu_shinkansen', 'hokuriku_shinkansen', 'yamagata_shinkansen', 'akita_shinkansen', 'hokkaido_shinkansen'].includes(selectedRouteId)) {
            // Override Tokyo, Ueno, Omiya (can be overwritten by local lines)
            const overrides = {
                tokyo: 0.0,
                ueno: 3.6,
                omiya: 30.3
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'kamiiida_line') {
            // Heian-dori (8.2 in Meijo) -> 0.0 for Kami-iida Line
            // Kami-iida is 0.8
            if (from.id === 'heian_dori') fromKm = 0.0;
            if (to.id === 'heian_dori') toKm = 0.0;
        } else if (selectedRouteId === 'metro_tozai_line') {
            // Override Reused Stations (Yamanote/Marunouchi/Ginza -> Tozai Line KMs)
            const overrides = {
                takadanobaba: 3.9,
                otemachi: 11.4,
                nihombashi: 12.2,
                kayabacho: 12.7
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'hanzomon_line') {
            // Override Reused Stations
            const overrides = {
                shibuya: 0.0,
                kudanshita: 6.7,
                otemachi: 8.8
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'hibiya_line') {
            const overrides = {
                ebisu: 1.0,
                kasumigaseki: 7.2,
                ginza: 8.7,
                akihabara: 12.1,
                ueno: 13.6,
                kita_senju: 20.3
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'chiyoda_line') {
            // Override Reused Stations
            const overrides = {
                omotesando: 3.1,
                kokkai_gijidomae: 6.4,
                kasumigaseki: 7.2,
                hibiya: 8.0,
                otemachi: 9.4,
                nishi_nippori: 15.0,
                kita_senju: 19.3
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'yurakucho_line') {
            // Override Reused Stations
            const overrides = {
                ikebukuro: 10.8,
                iidabashi: 16.3,
                ichigaya: 17.5,
                nagatacho: 19.3,
                yurakucho: 21.2,
                ginza_itchome: 21.7,
                tsukishima: 23.7,
                toyosu: 25.1
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'yamatoji_line') {
            // Re-align KMs to match Osaka Loop Line (Osaka=0, Tennoji=11.0)
            const overrides = {
                jr_namba: 7.6, // Approx
                imamiya: 8.8,
                shin_imamiya: 10.0,
                tennoji: 11.0,
                tobushijo_mae: 12.0,
                hirano: 13.5,
                kami: 15.1,
                kyuhoji: 16.7,
                yao: 18.5,
                shiki: 21.1,
                kashiwara: 22.2, // Approx
                takaida_yamatoji: 24.6,
                kawachi_katakami: 27.0,
                sango: 29.9,
                oji_nara: 31.7,
                horyuji: 35.3,
                yamato_koizumi: 38.5,
                yamato_koriyama: 42.3,
                nara: 47.1,
                narayama: 50.9,
                kizu: 54.1,
                kamo: 60.1
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'fukutoshin_line') {
            // Override Reused Stations
            const overrides = {
                ikebukuro: 11.5,
                shinjuku_sanchome: 16.8,
                meiji_jingumae: 19.4,
                shibuya: 20.2
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'seto_ohashi_line') {
            // Normalize Seto-Ohashi Line Distances (Relative to Okayama = 0.0)
            // Real world approx: Okayama(0) -> Chayamachi(15) -> Kojima(28) -> Sakaide(40) -> Takamatsu(60 / Yosan 0)
            // Yosan Line: Takamatsu(0), Sakaide(21.3), Utazu(25.9)
            // Formula: If station is in Shikoku, use Yosan KM + Offset.
            // Sakaide (21.3) is approx 40km from Okayama. So Offset = 40 - 21.3 = 18.7.
            // Let's use simplified overrides for key stations.
            const overrides = {
                okayama: 0.0,
                chayamachi: 14.9,
                kojima: 27.8,
                sakaide: 40.0, // Join point
                utazu: 44.6, // Sakaide(40) + 4.6
                marugame: 47.2, // Utazu(44.6) + 2.6
                takamatsu: 61.3 // Sakaide(40) + 21.3 (Backwards? No, Takamatsu is Start of Yosan)
                // Wait, Takamatsu is 21.3km from Sakaide.
                // Okayama -> Sakaide (40km). Sakaide -> Takamatsu (21.3km).
                // Distance Okayama-Takamatsu is approx 72km via Marine Liner.
                // Let's set Takamatsu to 72.0. Sakaide is 72.0 - 21.3 = 50.7?
                // Okayama(0) -> Sakaide(50.7)? That matches 72km total.
                // Let's use Takamatsu=71.8 (Marine Liner distance).
            };
            const normalize = (stationId) => {
                if (overrides[stationId]) return overrides[stationId];
                // Fallback for Yosan line stations (use Yosan km + offset)
                // Assume Takamatsu is 71.8. Yosan KM starts at 0 (Takamatsu).
                // So Distance from Okayama = 71.8 - Station.km?
                // Exception: Stations WEST of Sakaide (Utazu, etc).
                // Sakaide is Yosan 21.3.
                // If station KM > 21.3 (Utazu 25.9), it is further away.
                // Dist from Sakaide = Station.km - 21.3.
                // Dist from Okayama = Sakaide(from Okayama) + (Station.km - 21.3).
                const s = STATIONS[stationId];
                if (s && s.region === 'shikoku') {
                    // Simplified Logic relative to Sakaide(40.0)
                    // Sakaide Yosan KM = 21.3.
                    return 40.0 + Math.abs(s.km - 21.3);
                }
                return 0;
            };
            fromKm = normalize(from.id);
            toKm = normalize(to.id);
        } else if (selectedRouteId === 'namboku_line') {
            // Override Reused Stations
            const overrides = {
                meguro: 0.0,
                nagatacho: 6.6,
                yotsuya: 7.9,
                ichigaya: 8.9,
                iidabashi: 10.0,
                korakuen: 11.4,
                komagome: 15.0
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'marunouchi_line') {
            // Override Reused Stations (Yamanote KMs -> Marunouchi Line KMs)
            const overrides = {
                ikebukuro: 0.0,
                tokyo: 8.8,
                ginza: 9.9,
                shinjuku: 16.6
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'hibiya_line') {
            // Override Reused Stations (Yamanote/Others -> Hibiya Line KMs)
            const overrides = {
                ebisu: 1.0,
                kasumigaseki: 7.1,
                ginza: 8.7,
                akihabara: 13.6,
                ueno: 15.1
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'tokaido_main_line' || selectedRouteId === 'sanyo_main_line') {
            // Override reset KMs for Osaka (Loop 0.0) and align Sanyo/Tokaido to Tokyo=0 scale
            const overrides = {
                yamashina: 508.1,
                kyoto: 513.6,
                takatsuki: 535.2,
                shin_osaka: 552.6,
                osaka: 556.4,
                sannomiya: 587.0,
                kobe: 589.5,
                himeji: 644.3,
                okayama: 732.9
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'chuo_main_line') {
            // Override Nagoya (Tokaido 342) -> Chuo 396.9
            const overrides = {
                nagoya: 396.9,
                kanayama: 393.6 // Ensure consistency
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'joban_line') {
            // Override Reused Stations for Joban Linear Scale (Shinagawa = 0.0)
            const overrides = {
                shinagawa: 0.0,
                shimbashi: 4.9,
                tokyo: 6.8,
                ueno: 10.4,
                nippori: 12.6,
                sendai: 370.5 // Refined based on accumulation from Iwanuma -> Natori -> Sendai
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'sobu_rapid_line') {
            // Sobu Line Overrides (Tokyo = 0.0)
            const overrides = {
                kinshicho: 4.8,
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'kintetsu_kyoto_line') {
            // Override Kyoto (Tokaido 513.6) -> 0.0 for Kintetsu
            const overrides = {
                kyoto: 0.0,
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'higashiyama_line') {
            // Override Nagoya (Tokaido 342.0) -> 6.6 for Higashiyama Subway
            // Kamejima(5.5) -> Nagoya(6.6) -> Fushimi(7.9)
            const overrides = {
                nagoya: 6.6,
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'yosan_line') {
            // Override Takamatsu (Default 0.0 in Yosan data, but if reused elsewhere? Safer to explicit)
            const overrides = {
                takamatsu: 0.0,
                tadotsu: 32.7,
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'seto_ohashi_line') {
            // Override Takamatsu (71.8) and Okayama (0.0)
            const overrides = {
                okayama: 0.0,
                takamatsu: 71.8,
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'nippo_main_line') {
            const overrides = {
                kokura: 0.0,
                kagoshima_chuo: 462.6
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        } else if (selectedRouteId === 'thunderbird') {
            // Thunderbird Overrides (Via Kosei Line)
            // Osaka(0.0) -> Shin-Osaka(3.8) -> Kyoto(42.8) -> Yamashina(48.3)
            // Kosei Line: Yamashina(0.0) -> Omi-Shiotsu(74.1).
            // Tsuruga is ~13-14km from Omi-Shiotsu.
            // Yamashina to Tsuruga ~ 88km.
            // Kyoto(42.8) + Yamashina(5.5) + Tsuruga(~88) = ~136km.
            // Let's use simplified accurate relative distances from OSAKA.
            const overrides = {
                osaka: 0.0,
                shin_osaka: 3.8,
                takatsuki: 21.2,
                kyoto: 42.8,
                yamashina: 48.3,
                otsukyo: 53.7,
                katata: 66.0,
                omi_imazu: 97.2,
                omi_shiotsu: 129.1,
                tsuruga: 145.4 // Approx 145km from Osaka via Kosei
            };
            if (overrides[from.id] !== undefined) fromKm = overrides[from.id];
            if (overrides[to.id] !== undefined) toKm = overrides[to.id];
        }


        // Calculate Distance
        let distance = Math.abs(toKm - fromKm);

        // Special Branch Logic for Marunouchi Line
        if (selectedRouteId === 'marunouchi_line') {
            const branchStations = ['nakano_shimbashi', 'nakano_fujimicho', 'honancho'];
            const westMainStations = ['shin_nakano', 'higashi_koenji', 'shin_koenji', 'minami_asagaya', 'ogikubo'];
            const sakaueKm = 18.5; // Nakano-sakaue pivot

            const isFromBranch = branchStations.includes(from.id);
            const isToBranch = branchStations.includes(to.id);
            const isFromWest = westMainStations.includes(from.id);
            const isToWest = westMainStations.includes(to.id);

            // If routing between Branch and West Main (Ogikubo side), must go via Sakaue
            if ((isFromBranch && isToWest) || (isFromWest && isToBranch)) {
                // Dist = |From - Sakaue| + |To - Sakaue|
                distance = Math.abs(fromKm - sakaueKm) + Math.abs(toKm - sakaueKm);
            }
        }

        // Handle Loop Line (Yamanote & Meijo & Osaka Loop) wrap-around distance
        if (selectedRouteId === 'yamanote_line' && distance > 17.0) {
            distance = 34.5 - distance; // Total loop approx 34.5km
        }
        if (selectedRouteId === 'meijo_line' && distance > 13.2) {
            distance = 26.4 - distance; // Total loop approx 26.4km
        }
        if (selectedRouteId === 'osaka_loop_line' && distance > 10.8) {
            distance = 21.7 - distance; // Total loop approx 21.7km
        }

        let duration;

        const shinkansenIds = [
            'tokaido_shinkansen', 'tohoku_shinkansen', 'sanyo_shinkansen', 'joetsu_shinkansen', 'hokuriku_shinkansen',
            'yamagata_shinkansen', 'akita_shinkansen', 'hokkaido_shinkansen', 'kyushu_shinkansen', 'nishi_kyushu_shinkansen'
        ];
        const metroIds = [
            'ginza_line', 'marunouchi_line', 'marunouchi_branch', 'hibiya_line', 'metro_tozai_line', 'hanzomon_line',
            'chiyoda_line', 'yurakucho_line', 'fukutoshin_line', 'namboku_line'
        ];
        const nagoyaIds = [
            'higashiyama_line', 'meijo_line', 'sakura_dori_line', 'tsurumai_line', 'meiko_line', 'kamiiida_line'
        ];

        if (shinkansenIds.includes(selectedRouteId)) {
            // Shinkansen Speed: Smooth transition logic
            // Short hops (<50km): ~100km/h avg (0.6 min/km)
            // Long haul (>50km): Adds ~200km/h avg (0.3 min/km) component
            if (distance < 50) {
                duration = Math.ceil(distance * 0.6);
            } else {
                duration = Math.ceil(30 + (distance - 50) * 0.3);
            }
        } else if (selectedRouteId === 'seto_ohashi_line' || selectedRouteId === 'relay_kamome') {
            duration = Math.ceil(distance * 0.9);
        } else if (selectedRouteId === 'hanwa_line') {
            duration = Math.ceil(distance * 1.2);
        } else if (selectedRouteId === 'yamatoji_line') {
            // Yamatoji Rapid (approx 0.9 - 1.0)
            duration = Math.ceil(distance * 1.0);
        } else if (selectedRouteId === 'hankyu_kyoto_line' || selectedRouteId === 'keihan_main_line') {
            duration = Math.ceil(distance * 1.1);
        } else if (selectedRouteId === 'kintetsu_kyoto_line') {
            // Kyoto(0) - Nara(39) = 39km.
            // Express ~45-50min. 1.2 * 39 = 46.8 min.
            duration = Math.ceil(distance * 1.2);
        } else if (selectedRouteId === 'yosan_line') {
            // Takamatsu - Matsuyama (194km).
            // Local: ~4.5 - 5h. (Multiplier 1.4 ~ 1.5)
            // Express: ~2.5h. (Multiplier 0.8)
            // Defaulting to Local speed for accuracy.
            duration = Math.ceil(distance * 1.4);
        } else if (selectedRouteId === 'dosan_line') {
            // Tadotsu - Kochi (126km). Local ~3.5 - 4h (Mountainous).
            duration = Math.ceil(distance * 1.7);
        } else if (selectedRouteId === 'kotoku_line') {
            // Takamatsu - Tokushima (74km). Local ~2h 10m.
            duration = Math.ceil(distance * 1.75);
        } else if (selectedRouteId === 'nippo_main_line') {
            // Kokura - Kagoshima-Chuo (462km). Sonic is fast, Local is slow.
            // Using 1.4 multiplier (similar to Yosan).
            duration = Math.ceil(distance * 1.4);
        } else if (selectedRouteId === 'yosan_line_coast') {
            // Coastal Branch (Shimonada): Very slow, scenic. ~30-40km/h?
            duration = Math.ceil(distance * 1.5);
        } else if (selectedRouteId === 'midosuji_line') {
            duration = Math.ceil(distance * 1.8);
        } else if (selectedRouteId === 'sanin_main_line') {
            // San-in Main Line (Rural/Single Track sections) ~50km/h avg -> 1.2 min/km (Compromise for game pacing)
            duration = Math.ceil(distance * 1.2);
        } else if (selectedRouteId === 'joban_line' || selectedRouteId === 'sobu_main_line') {
            // Joban Line (Local/Rapid transfer speed approximation) & Sobu Main Line (Local/Rural)
            // ~370km in ~7 hours -> ~1.15 min/km (User Feedback)
            // Sobu Main Line: Chiba-Choshi ~70-80 mins for ~80km -> ~1.0 but actually stops a lot.
            // Local tends to be slower. 1.2 is safe for "Local".
            // Since Joban is 1.15, let's group Sobu Main Line here or give it its own.
            // Let's go with 1.2 for Sobu Main Line (simulating local stops).
            if (selectedRouteId === 'sobu_main_line') {
                duration = Math.ceil(distance * 1.25);
            } else {
                duration = Math.ceil(distance * 1.15);
            }
        } else if (selectedRouteId === 'sanyo_main_line' || selectedRouteId === 'tokaido_main_line' || selectedRouteId === 'sobu_rapid_line' || selectedRouteId === 'chuo_rapid_line') {
            // Main Line Rapid/Special Rapid (avg ~60km/h -> 1.0 min/km)
            duration = Math.ceil(distance * 1.0);
        } else if (selectedRouteId === 'chuo_main_line') {
            // Chuo Main Line (Mountainous + Transfers) ~ 1.6 min/km (Very slow)
            duration = Math.ceil(distance * 1.6);
        } else if (selectedRouteId === 'thunderbird') {
            // Limited Express Speed (~100-110 km/h) -> ~0.55 - 0.6 min/km
            duration = Math.ceil(distance * 0.6);
        } else if (metroIds.includes(selectedRouteId)) {
            duration = Math.ceil(distance * 2.2);
        } else if (nagoyaIds.includes(selectedRouteId)) {
            duration = Math.ceil(distance * 2.1);
        } else {
            // Default Local / Subway
            duration = Math.ceil(distance * 2.2);
        }

        // Minimum 1 min
        duration = Math.max(1, duration + 2); // +2 mins for initial wait/boarding

        let scenery = 'nature';
        const cityStations = ['tokyo', 'shinagawa', 'shin_yokohama', 'nagoya', 'kyoto', 'shin_osaka', 'shinjuku', 'shibuya', 'ikebukuro', 'shijo', 'karasumaoike', 'sendai', 'mito', 'kashiwa', 'kita_senju'];
        if (cityStations.includes(to.id) || cityStations.includes(from.id)) {
            scenery = 'city';
        }

        // Karasuma is all tunnel/city mostly, but defined as 'city' scenery generally.
        if (selectedRouteId === 'karasuma_line') scenery = 'city'; // Subway is underground (use dark/tunnel scenery?)
        // Actually JourneyView handles 'tunnel'? No, just 'city', 'nature', 'sea', 'fuji'.
        // We will default Karasuma to 'city' (aka dark/lights) or add 'tunnel' later if supported. 
        // For now 'city' is fine.

        return { from: departureStationId, to: destinationStationId, nameJp: route.nameJp, routeId: selectedRouteId, duration, distance, scenery };
    };

    const journeyData = getJourneyData();

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#333] p-4 font-sans pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {/* LCD Screen Container - Responsive Fixed Height for Scrolling */}
            <div className="bg-[#e0e0e0] p-3 md:p-8 rounded-xl shadow-inner border-4 border-[#b0b0b0] relative z-10 w-full max-w-4xl h-[85vh] md:h-[90vh] flex flex-col gap-2 md:gap-8 overflow-hidden">

                {/* Header / Current Status */}
                {/* Header / Current Status - Fixed to fill height and constrain child */}
                <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-2 md:p-4 rounded text-white shadow-md flex-1 flex flex-col w-full min-h-0 overflow-hidden">

                    {/* LCD Screen Area - Responsive Height */}
                    <div className="bg-[#f0f0f0] flex-1 w-full relative flex flex-col font-sans overflow-hidden rounded-md">

                        {/* Top Bar (Green Status) */}
                        <div className="bg-[#00ac6b] text-white p-3 flex justify-between items-center shadow-md z-30 border-b-4 border-[#008f59] flex-shrink-0 relative">
                            <div className="font-bold text-xl tracking-wider">
                                {step === 'departure' && '出発駅を選択してください'}
                                {step === 'destination' && '到着駅を選択してください'}
                                {step === 'confirm' && '内容を確認してください'}
                            </div>
                            <div className="bg-white/20 px-3 py-1 rounded text-sm font-mono">
                                {new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>

                        {/* Sub-Header / Current Selection Status */}
                        <div className="bg-white border-b border-gray-300 p-2 text-sm flex gap-4 text-gray-700 font-bold flex-shrink-0">
                            <div className={`px - 2 py - 1 rounded ${step === 'departure' ? 'bg-yellow-200 border border-yellow-400' : ''} `}>
                                乗車駅: {departureStationId ? STATIONS[departureStationId].nameJp : '未選択'}
                            </div>
                            <div className="text-gray-400">▶</div>
                            <div className={`px - 2 py - 1 rounded ${step === 'destination' ? 'bg-yellow-200 border border-yellow-400' : ''} `}>
                                降車駅: {destinationStationId ? STATIONS[destinationStationId].nameJp : '未選択'}
                            </div>
                        </div>

                        {/* Main Content Area - SCROLLABLE */}
                        <div ref={scrollRef} className="flex-1 p-6 relative bg-[#f0f0f0] overflow-y-auto">

                            {/* Confirm Screen Ticket Preview */}
                            {step === 'confirm' && journeyData && (
                                <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in fade-in zoom-in duration-300">
                                    <div className="text-2xl font-bold text-[#333]">以下の内容で発券しますか？</div>
                                    {/* Responsive Container for Ticket */}
                                    <div className="w-full flex justify-center overflow-hidden py-2">
                                        <div className="transform scale-75 md:scale-100 origin-center">
                                            <Ticket
                                                route={route}
                                                fromStation={STATIONS[departureStationId]}
                                                toStation={STATIONS[destinationStationId]}
                                                duration={journeyData.duration}
                                                startTime={new Date()}
                                            />
                                        </div>
                                    </div>
                                    <div className="text-xl font-bold text-red-600 bg-yellow-100 px-6 py-2 border border-red-400 rounded">
                                        所要時間: {formatDuration(journeyData.duration)}
                                    </div>
                                </div>
                            )}

                            {/* Station Grid */}
                            {(step === 'departure' || step === 'destination') && (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 relative z-20">
                                    {stations.map((station, index) => {
                                        if (!station) return null; // Safety check

                                        // Check for transfers (exists in other routes OR mapped transfer OR same name)
                                        let isTransfer = ROUTES.some(r => {
                                            // Skip current route
                                            if (r.id === selectedRouteId) return false;

                                            // 1. Direct ID match
                                            // Ensure we are not matching across route variants (e.g., Yosan vs Yosan Coast) unless explicit?
                                            // Fix: If selectedRoute is Yosan, and r.id is Yosan Coast (or vice-versa), IGNORE implicit station match.
                                            // This prevents 'mukaibara' or others from showing transfer unless explicitly defined in yosan_data.js.
                                            const isYosanVariant = (id1, id2) => {
                                                const v = ['yosan_line', 'yosan_line_coast'];
                                                return v.includes(id1) && v.includes(id2);
                                            };
                                            if (isYosanVariant(selectedRouteId, r.id)) {
                                                // Skip implicit match for variants. Rely on explicit transfer.
                                            } else if (r.stations.includes(station.id)) {
                                                // Specific exclusion:
                                                // If we are on 'yosan_line' and found in 'seto_ohashi_line' (if it exists) -> Valid.
                                                return true;
                                            }

                                            // 2. Mapped transfer match
                                            // Ensure tid is a STATION ID, not a route ID.
                                            // If tid is a Route ID (e.g. 'seto_ohashi_line'), r.stations won't include it.
                                            // So this check is safe, but we can make it explicitly check matching route ID.
                                            if (station.transfer && station.transfer.some(tid => {
                                                // Check variant suppression for explicit transfers too
                                                if (isYosanVariant(selectedRouteId, r.id)) return false;

                                                // If tid is a route ID (e.g. 'yosan_line'), checks if 'r' is that route.
                                                if (r.id === tid) return true;
                                                // If tid is a station ID, check if r contains it.
                                                if (r.stations.includes(tid)) return true;
                                                return false;
                                            })) return true;

                                            return false;
                                        });

                                        // Special Override: Nakano-sakaue is a transfer point within Marunouchi Line (Branch)
                                        if (selectedRouteId === 'marunouchi_line' && station.id === 'nakano_sakaue') {
                                            isTransfer = true;
                                        }

                                        const isDisabled = step === 'destination' && station.id === departureStationId;
                                        // Mimic 3D button styling
                                        return (
                                            <button
                                                key={`${station.id} -${index} `}
                                                onClick={() => {
                                                    console.log("Selected:", station.id);
                                                    !isDisabled && handleStationSelect(station.id);
                                                }}
                                                disabled={isDisabled}
                                                className={`
                                        relative group h-32 md:h-36 rounded-lg border-2 cursor-pointer
                                        flex flex-col items-center justify-center font-bold shadow-[2px_2px_5px_rgba(0,0,0,0.2)]
                                        transition-all active:translate-y-1 active:shadow-none
                                        ${isDisabled
                                                        ? 'bg-gray-300 text-gray-400 border-gray-400 cursor-not-allowed shadow-none'
                                                        : isTransfer
                                                            ? 'bg-orange-50 text-orange-800 border-orange-400 hover:bg-orange-100'
                                                            : 'bg-white text-black border-[#ccc] hover:bg-[#e0f7fa] hover:border-[#00ac6b] hover:text-[#00ac6b]'
                                                    }
`}
                                            >
                                                <span className="text-2xl">{station.nameJp}</span>

                                                {isTransfer && !isDisabled && (
                                                    <span className="absolute top-1 right-1 bg-orange-500 text-white text-[10px] px-1 rounded">乗換可</span>
                                                )}

                                                {/* Button Gloss Effect */}
                                                {!isDisabled && (
                                                    <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/80 to-transparent rounded-t-md opacity-50 pointer-events-none"></div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                        </div>

                        {/* Ad Banner Area */}
                        <div className="bg-white border-t border-gray-300 h-[50px] flex items-center justify-center overflow-hidden" style={{ maxHeight: '50px' }}>
                            <div className="w-full h-[50px]">
                                <AdBanner
                                    slotId="5243582495"
                                    format="horizontal"
                                    responsive="false"
                                    className="my-0 h-[50px]"
                                    style={{ height: '50px', maxHeight: '50px' }}
                                />
                            </div>
                        </div>

                        {/* Bottom Navigation Bar */}
                        <div className="bg-[#dcdcdc] p-2 md:p-4 flex justify-between items-center border-t border-gray-400 flex-shrink-0 gap-2 relative z-30">
                            {step !== 'departure' ? (
                                <button
                                    onClick={() => {
                                        if (step === 'destination') {
                                            onBack(); // Exit to Title Screen
                                        } else if (startStationId) {
                                            // Reset from Confirm to Destination (Locked)
                                            // If we started with a fixed station (direct or transfer), we go back to destination select
                                            setStep('destination');
                                            setDestinationStationId(null);
                                        } else {
                                            // Reset from Confirm to Departure (Unlocked)
                                            setStep('departure');
                                            setDepartureStationId(null);
                                            setDestinationStationId(null);
                                        }
                                    }}
                                    className="h-12 md:h-16 flex-1 bg-[#d32f2f] text-white font-bold rounded shadow-[0_4px_0_#b71c1c] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-1 md:gap-2 text-sm md:text-xl"
                                >
                                    <span>{step === 'confirm' ? '◀' : '✖'}</span> {step === 'confirm' ? '戻る' : '最初の画面に戻る'}
                                </button>
                            ) : (
                                <button
                                    onClick={onBack}
                                    className="h-12 md:h-16 flex-1 bg-gray-500 text-white font-bold rounded shadow-[0_4px_0_#444] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-1 md:gap-2 text-sm md:text-xl"
                                >
                                    <span>◀</span> 路線選択に戻る
                                </button>
                            )}

                            {step === 'confirm' && (
                                <button
                                    onClick={() => onTicketPurchase(journeyData)}
                                    className="h-12 md:h-16 flex-1 bg-[#00ac6b] text-white font-bold rounded shadow-[0_4px_0_#008f59] active:shadow-none active:translate-y-1 transition-all animate-pulse flex items-center justify-center gap-1 md:gap-2 text-sm md:text-xl"
                                >
                                    発券確認 / OK
                                </button>
                            )}
                        </div>

                    </div>
                </div>
            </div >
        </div >
    );
};

export default TicketMachine;
