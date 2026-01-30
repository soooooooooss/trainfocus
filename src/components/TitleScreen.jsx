import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { ROUTES, STATIONS } from '../data/trainData';

// Fix for default marker icon in Leaflet with Webpack/Vite
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to fly to the selected station when it changes
const MapUpdater = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo(center, 13, { duration: 2 });
    }, [center, map]);
    return null;
};

const StationMap = ({ stationId, onClose }) => {
    const station = STATIONS[stationId];

    // Default safe coordinates if missing (Tokyo)
    const lat = station?.lat || 35.6812;
    const lng = station?.lng || 139.7671;
    const position = [lat, lng];

    return (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-3xl shadow-2xl p-4 w-full max-w-2xl h-[500px] relative flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                <div className="text-center mb-2 flex justify-between items-center bg-gray-100 p-2 rounded-lg">
                    <div className="flex flex-col items-start">
                        <h2 className="text-xl font-black text-gray-800">現在地確認</h2>
                        <p className="text-gray-500 text-xs">{station?.nameJp || 'Unknown'}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-full w-8 h-8 flex items-center justify-center font-bold"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 rounded-xl overflow-hidden border-2 border-gray-200 relative z-0">
                    <MapContainer
                        center={position}
                        zoom={13}
                        style={{ height: '100%', width: '100%' }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position}>
                            <Popup>
                                <div className="text-center font-bold">
                                    {station?.nameJp}<br />
                                    {station?.name}
                                </div>
                            </Popup>
                        </Marker>
                        <MapUpdater center={position} />
                    </MapContainer>
                </div>
            </motion.div>
        </div>
    );
};

const StationRoulette = ({ onComplete }) => {
    const CANDIDATES = [
        'tokyo', 'shin_osaka', 'hakata', 'sendai', 'nagoya',
        'niigata', 'kanazawa', 'okayama', 'takamatsu', 'nagasaki', 'shin_hakodate_hokuto', 'kagoshima_chuo'
    ];

    const [status, setStatus] = useState('idle'); // idle, spinning, stopping, won
    const [displayIndex, setDisplayIndex] = useState(0);
    const [finalStationId, setFinalStationId] = useState(null);

    useEffect(() => {
        let interval;
        if (status === 'spinning' || status === 'stopping') {
            interval = setInterval(() => {
                setDisplayIndex(prev => (prev + 1) % CANDIDATES.length);
            }, 50); // Fast cycle
        }
        return () => clearInterval(interval);
    }, [status]);

    const handleSpin = () => {
        setStatus('spinning');

        // Random duration for spin before stopping sequence
        setTimeout(() => {
            handleStopSequence();
        }, 1500);
    };

    const handleStopSequence = () => {
        setStatus('stopping');

        // Pick winner
        const winnerIndex = Math.floor(Math.random() * CANDIDATES.length);
        const winnerId = CANDIDATES[winnerIndex];
        setFinalStationId(winnerId);

        // Slow down effect manually or just stop abruptly for impact? 
        // Let's stop abruptly after a bit of "stopping" time for suspense
        setTimeout(() => {
            // Force display to winner
            setDisplayIndex(winnerIndex);
            setStatus('won');
        }, 1000);
    };

    const handleConfirm = () => {
        if (finalStationId) {
            onComplete(finalStationId);
        }
    };

    const currentId = status === 'won' ? finalStationId : CANDIDATES[displayIndex];
    const currentStation = STATIONS[currentId];
    const displayName = currentStation?.nameJp || '???';
    const displayNameEn = currentStation?.name || '???';

    return (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gray-900 rounded-3xl shadow-2xl p-1 w-full max-w-sm border border-white/10 relative overflow-hidden"
            >
                {/* Neon Glow Lines */}
                <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-cyan-500 blur-[4px]"></div>
                <div className="absolute bottom-0 left-1/4 w-1/2 h-1 bg-pink-500 blur-[4px]"></div>

                <div className="bg-gray-900/90 rounded-[22px] p-8 text-center relative z-10 h-full flex flex-col items-center">

                    <h2 className="text-3xl font-bold text-white mb-2 tracking-widest font-sans mt-4">
                        出発駅<span className="text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">ルーレット</span>
                    </h2>

                    <p className="text-gray-400 text-sm mb-8 tracking-wider font-bold">
                        まずはあなたの出発駅を決めます
                    </p>

                    {/* Window for Roulette */}
                    <div className="w-full bg-black/50 border border-white/20 rounded-xl p-6 mb-8 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
                        {/* Overlay Gradient for 3D barrel feel */}
                        <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-black to-transparent z-20 pointer-events-none"></div>
                        <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none"></div>

                        {/* Center Highlight Line */}
                        <div className="absolute inset-x-4 top-1/2 h-[1px] bg-red-500/50 z-10 pointer-events-none"></div>

                        <div className="h-20 flex flex-col items-center justify-center relative w-full">
                            <AnimatePresence>
                                <motion.div
                                    key={displayIndex} // Re-render on index change
                                    initial={status !== 'won' ? { y: 20, opacity: 0.5, filter: 'blur(4px)' } : { scale: 1.5, opacity: 0 }}
                                    animate={status !== 'won' ? { y: 0, opacity: 1, filter: 'blur(0px)' } : { scale: 1, opacity: 1 }}
                                    exit={status !== 'won' ? { y: -20, opacity: 0 } : undefined}
                                    transition={{ duration: 0.05 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center"
                                >
                                    {/* Japanese Text - Centered absolutely */}
                                    <span
                                        className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pt-2 text-3xl md:text-4xl font-black tracking-widest whitespace-nowrap leading-none ${status === 'won' ? 'text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]' : 'text-white'}`}
                                    >
                                        {displayName}
                                    </span>

                                    {/* English Text - Absolute bottom to not affect center */}
                                    <span className="absolute bottom-0 text-[10px] text-cyan-600 font-mono tracking-[0.2em] uppercase leading-none">
                                        {displayNameEn}
                                    </span>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {status === 'idle' && (
                        <button
                            onClick={handleSpin}
                            className="w-full py-4 rounded-xl font-bold text-xl bg-cyan-600 text-white shadow-[0_0_20px_rgba(8,145,178,0.4)] hover:shadow-[0_0_30px_rgba(8,145,178,0.6)] hover:bg-cyan-500 transition-all tracking-widest relative overflow-hidden group"
                        >
                            <span className="relative z-10">ルーレットを回す</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    )}

                    {(status === 'spinning' || status === 'stopping') && (
                        <button disabled className="w-full py-4 rounded-xl font-bold text-xl bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed tracking-widest">
                            抽選中...
                        </button>
                    )}

                    {status === 'won' && (
                        <motion.button
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            onClick={handleConfirm}
                            className="w-full py-4 rounded-xl font-bold text-xl bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-[0_0_20px_rgba(192,38,211,0.5)] hover:shadow-[0_0_30px_rgba(192,38,211,0.7)] hover:scale-105 transition-all tracking-widest border border-white/20"
                        >
                            旅に出る
                        </motion.button>
                    )}

                </div>
            </motion.div>
        </div>
    );
};

const IntroScreen = ({ onComplete }) => {
    return (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gray-900 rounded-3xl shadow-2xl p-1 w-full max-w-lg border border-white/10 relative overflow-hidden"
            >
                <div className="bg-gray-900/90 rounded-[22px] p-8 text-center relative z-10 h-full flex flex-col items-center">

                    <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-cyan-200 mb-8 tracking-[0.1em] drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                        style={{ fontFamily: "'Inter', sans-serif" }}>
                        TRAINFOCUS
                    </h1>

                    <div className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 tracking-wider font-medium space-y-4 text-left">
                        <p>
                            このアプリは、あなたの<span className="text-cyan-400 font-bold">作業への集中をサポートする</span><br className="hidden md:inline" />
                            鉄道旅シミュレーターです。
                        </p>
                        <p>
                            目的地までの所要時間を、そのまま作業時間に。<br className="hidden md:inline" />
                            移動距離に応じてマイルが貯まります。
                        </p>
                        <p>
                            貯めたマイルを使って、<br className="hidden md:inline" />
                            各駅の名産品を集めましょう。
                        </p>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onComplete}
                        className="w-full py-4 rounded-xl font-bold text-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)] transition-all tracking-widest border border-white/20"
                    >
                        旅を始める
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

const TitleScreen = ({ onSelectLine, totalMiles = 0, onOpenShop }) => {
    const [lastStationId, setLastStationId] = useState(null);
    const [showRoulette, setShowRoulette] = useState(false);
    const [showIntro, setShowIntro] = useState(false);
    const [showMap, setShowMap] = useState(false);

    useEffect(() => {
        const storedStation = localStorage.getItem('lastStationId');
        if (storedStation) {
            setLastStationId(storedStation);
        } else {
            // First time? Show Intro Screen FIRST
            setShowIntro(true);
        }
    }, []);

    const handleIntroComplete = () => {
        setShowIntro(false);
        setShowRoulette(true);
    };

    const handleRouletteComplete = (stationId) => {
        localStorage.setItem('lastStationId', stationId);
        setLastStationId(stationId);
        setShowRoulette(false);
    };

    const yamanoteStations = ROUTES.find(r => r.id === 'yamanote_line')?.stations || [];
    const shinkansenStations = ROUTES.find(r => r.id === 'tokaido_shinkansen')?.stations || [];
    const karasumaStations = ROUTES.find(r => r.id === 'karasuma_line')?.stations || [];

    const meijoStations = ROUTES.find(r => r.id === 'meijo_line')?.stations || [];
    const tohokuStations = ROUTES.find(r => r.id === 'tohoku_shinkansen')?.stations || [];
    const joetsuStations = ROUTES.find(r => r.id === 'joetsu_shinkansen')?.stations || [];
    const hokurikuStations = ROUTES.find(r => r.id === 'hokuriku_shinkansen')?.stations || [];
    const yamagataStations = ROUTES.find(r => r.id === 'yamagata_shinkansen')?.stations || [];
    const akitaStations = ROUTES.find(r => r.id === 'akita_shinkansen')?.stations || [];
    const hokkaidoStations = ROUTES.find(r => r.id === 'hokkaido_shinkansen')?.stations || [];
    const kyushuStations = ROUTES.find(r => r.id === 'kyushu_shinkansen')?.stations || [];

    const setoOhashiStations = ROUTES.find(r => r.id === 'seto_ohashi_line')?.stations || [];
    const relayKamomeStations = ROUTES.find(r => r.id === 'relay_kamome')?.stations || [];
    const nishiKyushuStations = ROUTES.find(r => r.id === 'nishi_kyushu_shinkansen')?.stations || [];
    const sanyoStations = ROUTES.find(r => r.id === 'sanyo_shinkansen')?.stations || [];
    const sakuraStations = ROUTES.find(r => r.id === 'sakura_dori_line')?.stations || [];

    const osakaLoopStations = ROUTES.find(r => r.id === 'osaka_loop_line')?.stations || [];
    const keihanStations = ROUTES.find(r => r.id === 'keihan_main_line')?.stations || [];

    // Rules:
    // Yamanote: Allowed if not set (Start at Tokyo default), or at Tokyo/Shinagawa, or already on Yamanote


    const currentLocationName = lastStationId ? STATIONS[lastStationId]?.nameJp : '未設定 (START)';

    // Debug: Check why Shinkansen is allowed
    // console.log("LastStation:", lastStationId, "ShinkansenAllowed:", isShinkansenAllowed);

    // Explicit override: If on Karasuma (and not Kyoto), disable Shinkansen strictly?
    // Already covered by !includes logic unless lastStationId is null.
    // If lastStationId is null, user is at START, so they CAN ride Shinkansen.

    // Check if lastStationId is valid string but not in STATIONS?
    // If so, treat as null?
    const isValidStation = lastStationId && STATIONS[lastStationId];

    // Re-eval rules using strict validity
    const isYamanoteAllowed = !isValidStation || yamanoteStations.includes(lastStationId);
    // Kyoto is in both, so includes() works.
    const isShinkansenAllowed = !isValidStation || shinkansenStations.includes(lastStationId) || sanyoStations.includes(lastStationId); // Sharing stations? No, direct checks.
    // But Shin-Osaka is in both. If at Shin-Osaka, both should be allowed?
    // sanyoStations has shin_osaka. shinkansenStations (Tokaido) has shin_osaka.
    const isTokaidoAllowed = !isValidStation || shinkansenStations.includes(lastStationId) || lastStationId === 'shin_osaka_m';
    const isSanyoAllowed = !isValidStation || sanyoStations.includes(lastStationId) || lastStationId === 'shin_osaka_m';

    const isTohokuAllowed = !isValidStation || tohokuStations.includes(lastStationId);
    const isJoetsuAllowed = !isValidStation || joetsuStations.includes(lastStationId);
    const isHokurikuAllowed = !isValidStation || hokurikuStations.includes(lastStationId);
    const isYamagataAllowed = !isValidStation || yamagataStations.includes(lastStationId);
    const isAkitaAllowed = !isValidStation || akitaStations.includes(lastStationId);
    const isHokkaidoAllowed = !isValidStation || hokkaidoStations.includes(lastStationId);
    const isKyushuAllowed = !isValidStation || kyushuStations.includes(lastStationId);
    const isSetoOhashiAllowed = !isValidStation || setoOhashiStations.includes(lastStationId);

    // Explicit override for Okayama to allow Seto Ohashi from Sanyo arrival
    // If at Okayama, allow Seto Ohashi
    const isOkayama = lastStationId === 'okayama';
    const showSetoOhashi = isSetoOhashiAllowed || isOkayama;

    // Relay Kamome allows usage if at Hakata/Shin-Tosu (Kyushu) or Takeo-Onsen (NishiKyushu connection)
    const isRelayKamomeAllowed = !isValidStation || relayKamomeStations.includes(lastStationId);
    // Nishi Kyushu allows usage if at Takeo-Onsen or within line
    const isNishiKyushuAllowed = !isValidStation || nishiKyushuStations.includes(lastStationId);

    const showRelayKamome = isRelayKamomeAllowed;
    const showNishiKyushu = isNishiKyushuAllowed;

    const isKarasumaAllowed = lastStationId && (karasumaStations.includes(lastStationId) || lastStationId === 'karasuma');
    const isSakuraDoriAllowed = lastStationId && sakuraStations.includes(lastStationId);
    const isMeijoAllowed = lastStationId && meijoStations.includes(lastStationId);
    // Hankyu Logic: Allow if at Osaka-Umeda, Juso, Katsura, Karasuma, Kyoto-Kawaramachi OR if starting fresh (null) ?? 
    // Usually we only show connected lines.
    // If we are at 'osaka_umeda', Karasuma, Kyoto-Kawaramachi, etc.
    // Also, if we are at 'shijo' (Karasuma Line), we should allow transfer to Hankyu (via Karasuma).
    // If we are at 'tokyo' (Start), we shouldn't see Hankyu (it's in Osaka/Kyoto).
    // So if lastStationId is null (Start), show minimal? Or show all major starting points?
    // Current design shows Shinkansen at start.
    // Let's only show Hankyu if we are in Kansai area?
    // stations: osaka_umeda, karasuma, kyoto_kawaramachi, ...

    // Allow if at any Hankyu station
    const hankyuStations = ROUTES.find(r => r.id === 'hankyu_kyoto_line')?.stations || [];
    const isHankyuAllowed = lastStationId && (hankyuStations.includes(lastStationId) || lastStationId === 'umeda_m');

    // Allow transfer from Shijo -> Karasuma (Hankyu)
    const isShijo = lastStationId === 'shijo';

    // Allow transfer from Osaka/Shin-Osaka? 
    // Shin-Osaka <-> Osaka-Umeda is close but not same station.
    // If strict, only exact matches or transfers.
    // Let's allow if at 'karasuma' or 'shijo' or 'osaka_umeda' or 'kyoto_kawaramachi'.

    // Also Start Screen? User said "Always displayed". It means I probably shouldn't show it at Tokyo start.

    const isOsaka = lastStationId === 'osaka';

    const showShinkansen = isTokaidoAllowed;
    const showSanyo = isSanyoAllowed;
    const showTohoku = isTohokuAllowed;
    const showJoetsu = isJoetsuAllowed;
    const showHokuriku = isHokurikuAllowed;
    const showYamagata = isYamagataAllowed;
    const showAkita = isAkitaAllowed;
    const showHokkaido = isHokkaidoAllowed;
    const showKyushu = isKyushuAllowed;
    const showYamanote = isYamanoteAllowed;
    const showKarasuma = isKarasumaAllowed;
    const showSakuraDori = isSakuraDoriAllowed;
    const showMeijo = isMeijoAllowed;

    const isOsakaLoopAllowed = lastStationId && (osakaLoopStations.includes(lastStationId) || lastStationId === 'osaka' || lastStationId === 'osaka_umeda' || lastStationId === 'umeda_m');
    const showOsakaLoop = isOsakaLoopAllowed;

    // Keihan Logic
    // Allow if at Keihan station OR transfer points
    const isKeihanAllowed = lastStationId && (
        keihanStations.includes(lastStationId) ||
        lastStationId === 'kyobashi' || // Transfer from JR
        lastStationId === 'kyoto_kawaramachi' || // Transfer from Hankyu
        lastStationId === 'sanjo_keihan' // Transfer from Tozai
    );
    const showKeihan = isKeihanAllowed;

    // Tozai Line Logic
    const tozaiStations = ROUTES.find(r => r.id === 'tozai_line')?.stations || [];
    // Allow if at Tozai station OR transfer points
    const isTozaiAllowed = lastStationId && (
        tozaiStations.includes(lastStationId) ||
        lastStationId === 'sanjo' // Transfer from Keihan
        // karasumaoike is shared ID, so it covers Karasuma transfer
    );
    const showTozai = isTozaiAllowed;

    // Hanwa Line Logic
    const hanwaStations = ROUTES.find(r => r.id === 'hanwa_line')?.stations || [];
    const isHanwaAllowed = lastStationId && (
        hanwaStations.includes(lastStationId) ||
        lastStationId === 'tennoji' || // Start from Tennoji (Loop Line)
        lastStationId === 'tennoji_m' // Start from Tennoji (Midosuji Line)
    );
    const showHanwa = isHanwaAllowed;

    // Midosuji Line Logic
    const midosujiStations = ROUTES.find(r => r.id === 'midosuji_line')?.stations || [];
    const isMidosujiAllowed = lastStationId && (
        midosujiStations.includes(lastStationId) ||
        lastStationId === 'osaka' || // Transfer to Umeda
        lastStationId === 'osaka_umeda' || // Transfer to Umeda
        lastStationId === 'shin_osaka' || // Transfer from Shinkansen
        lastStationId === 'tennoji' || // Transfer from Loop/Hanwa
        lastStationId === 'yodoyabashi' // Keihan transfer
    );
    const showMidosuji = isMidosujiAllowed;

    // Update Hankyu showing if at Gion-Shijo (Transfer to Kawaramachi)
    const isGionShijo = lastStationId === 'gion_shijo';
    const showHankyu = isHankyuAllowed || isShijo || isOsaka || isGionShijo;

    return (
        <div className="min-h-screen bg-[#333] flex flex-col items-center justify-center p-8 font-sans text-white relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

            {/* Total Miles Display */}
            <div className="z-20 mb-6 md:absolute md:top-8 md:right-8 md:mb-0 flex gap-4">
                {/* Dev Reset Button */}


                <div className="bg-black/50 backdrop-blur border border-yellow-500/50 px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="text-yellow-400 text-xs font-bold">MILES</span>
                    <span className="text-xl font-bold font-mono tracking-widest">{totalMiles.toLocaleString()}</span>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 md:mb-12 text-center z-10"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-cyan-200 drop-shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                    style={{ fontFamily: "'Inter', sans-serif" }}>
                    TRAINFOCUS
                </h1>
                <p className="text-gray-400 tracking-widest text-sm md:text-lg">路線を選択してください</p>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-6xl w-full z-10">
                {/* Tokaido Shinkansen Card */}
                {showShinkansen && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('tokaido_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-600 to-blue-800 border-blue-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">東海道新幹線</h2>
                        <p className="text-blue-100 text-sm opacity-80">東京 ⇄ 新大阪</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">超特急</div>
                    </motion.button>
                )}

                {/* Sanyo Shinkansen Card */}
                {showSanyo && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sanyo_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-indigo-700 to-blue-900 border-indigo-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-indigo-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">山陽新幹線</h2>
                        <p className="text-indigo-100 text-sm opacity-80">新大阪 ⇄ 博多</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">JR WEST</div>
                    </motion.button>
                )}



                {/* Seto-Ohashi Line Card */}
                {showSetoOhashi && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('seto_ohashi_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-500 to-cyan-400 border-blue-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-600 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🌊</div>
                        <h2 className="text-3xl font-bold mb-2">瀬戸大橋線</h2>
                        <p className="text-blue-100 text-sm opacity-80">岡山 ⇄ 高松</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">MARINE LINER</div>
                    </motion.button>
                )}



                {/* Relay Kamome Card */}
                {showRelayKamome && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('relay_kamome')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-gray-700 to-gray-900 border-gray-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-gray-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">リレーかもめ</h2>
                        <p className="text-gray-100 text-sm opacity-80">博多 ⇄ 武雄温泉</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">RELAY KAMOME</div>
                    </motion.button>
                )}

                {/* Nishi Kyushu Shinkansen Card */}
                {showNishiKyushu && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('nishi_kyushu_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-500 to-rose-600 border-red-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-red-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🕊️</div>
                        <h2 className="text-3xl font-bold mb-2">西九州新幹線</h2>
                        <p className="text-red-100 text-sm opacity-80">武雄温泉 ⇄ 長崎</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">KAMOME</div>
                    </motion.button>
                )}

                {/* Kyushu Shinkansen Card */}
                {showKyushu && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('kyushu_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-700 to-red-900 border-red-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-red-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">九州新幹線</h2>
                        <p className="text-red-100 text-sm opacity-80">博多 ⇄ 鹿児島中央</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">JR KYUSHU</div>
                    </motion.button>
                )}

                {/* Tohoku Shinkansen Card */}
                {showJoetsu && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('joetsu_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-teal-600 to-teal-800 border-teal-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-teal-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">上越新幹線</h2>
                        <p className="text-teal-100 text-sm opacity-80">東京 ⇄ 新潟</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">JR EAST</div>
                    </motion.button>
                )}

                {/* Hokuriku Shinkansen Card */}
                {showHokuriku && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hokuriku_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#c0a888] to-[#998460] border-amber-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-amber-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">北陸新幹線</h2>
                        <p className="text-orange-100 text-sm opacity-80">東京 ⇄ 敦賀</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">KAGAYAKI</div>
                    </motion.button>
                )}

                {/* Osaka Loop Line Card */}
                {showOsakaLoop && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('osaka_loop_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-600 to-red-600 border-orange-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🔄</div>
                        <h2 className="text-3xl font-bold mb-2">大阪環状線</h2>
                        <p className="text-orange-100 text-sm opacity-80">大阪市内循環</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">LOOP LINE</div>
                    </motion.button>
                )}

                {/* Hanwa Line Card */}
                {showHanwa && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hanwa_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-500 to-orange-700 border-orange-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🍊</div>
                        <h2 className="text-3xl font-bold mb-2">阪和線</h2>
                        <p className="text-orange-100 text-sm opacity-80">天王寺 ⇄ 和歌山</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">KISHU RAPID</div>
                    </motion.button>
                )}

                {/* Midosuji Line Card */}
                {showMidosuji && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('midosuji_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-600 to-red-800 border-red-500/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-red-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                        <h2 className="text-3xl font-bold mb-2">御堂筋線</h2>
                        <p className="text-red-100 text-sm opacity-80">江坂 ⇄ なかもず</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">OSAKA METRO</div>
                    </motion.button>
                )}

                {/* Keihan Main Line Card */}
                {showKeihan && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('keihan_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-green-700 to-green-900 border-green-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-green-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">⛩️</div>
                        <h2 className="text-3xl font-bold mb-2">京阪本線</h2>
                        <p className="text-green-100 text-sm opacity-80">淀屋橋 ⇄ 出町柳</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">ELEGANT SALOON</div>
                    </motion.button>
                )}

                {/* Kyoto Tozai Line Card */}
                {showTozai && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('tozai_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-600 to-red-600 border-orange-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                        <h2 className="text-3xl font-bold mb-2">地下鉄東西線</h2>
                        <p className="text-orange-100 text-sm opacity-80">六地蔵 ⇄ 太秦天神川</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">TOZAI LINE</div>
                    </motion.button>
                )}



                {/* Akita Shinkansen Card */}
                {showAkita && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('akita_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-pink-600 to-rose-500 border-pink-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-pink-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚅</div>
                        <h2 className="text-3xl font-bold mb-2">秋田新幹線</h2>
                        <p className="text-pink-100 text-sm opacity-80">東京 ⇄ 秋田</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">KOMACHI</div>
                    </motion.button>
                )}



                {/* Hokkaido Shinkansen Card */}
                {showHokkaido && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hokkaido_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-700 to-purple-600 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-emerald-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚄</div>
                        <h2 className="text-3xl font-bold mb-2">北海道新幹線</h2>
                        <p className="text-purple-100 text-sm opacity-80">東京 ⇄ 新函館北斗</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">HAYABUSA</div>
                    </motion.button>
                )}

                {/* Tohoku Shinkansen Card */}
                {showTohoku && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('tohoku_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-600 to-emerald-800 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-emerald-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚄</div>
                        <h2 className="text-3xl font-bold mb-2">東北新幹線</h2>
                        <p className="text-emerald-100 text-sm opacity-80">東京 ⇄ 新青森</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">HAYABUSA</div>
                    </motion.button>
                )}

                {/* Yamagata Shinkansen Card */}
                {showYamagata && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('yamagata_shinkansen')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-purple-600 to-orange-400 border-purple-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-purple-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚄</div>
                        <h2 className="text-3xl font-bold mb-2">山形新幹線</h2>
                        <p className="text-purple-100 text-sm opacity-80">東京 ⇄ 新庄</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">TSUBASA</div>
                    </motion.button>
                )}

                {/* Yamanote Line Card */}
                {showYamanote && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('yamanote_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#80c342] to-[#5a8f29] border-[#aaff66]/30 cursor-pointer"
                    >
                        <div className="text-4xl mb-4 bg-white text-[#80c342] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2">山手線</h2>
                        <p className="text-green-100 text-sm opacity-80">東京・環状線</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">通勤電車</div>
                    </motion.button>
                )}

                {/* Karasuma Line Card */}
                {showKarasuma && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('karasuma_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-600 to-emerald-800 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="text-4xl mb-4 bg-white text-emerald-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                        <h2 className="text-3xl font-bold mb-2">烏丸線</h2>
                        <p className="text-emerald-100 text-sm opacity-80">京都 地下鉄</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">国際会館 ⇄ 竹田</div>
                    </motion.button>
                )}

                {/* Sakura-dori Line Card */}
                {showSakuraDori && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sakura_dori_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-600 to-red-800 border-red-400/30 cursor-pointer"
                    >
                        <div className="text-4xl mb-4 bg-white text-red-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🌸</div>
                        <h2 className="text-3xl font-bold mb-2">桜通線</h2>
                        <p className="text-red-100 text-sm opacity-80">名古屋 地下鉄</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">太閤通 ⇄ 徳重</div>
                    </motion.button>
                )}

                {/* Meijo Line Card */}
                {showMeijo && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('meijo_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-purple-600 to-purple-800 border-purple-400/30 cursor-pointer"
                    >
                        <div className="text-4xl mb-4 bg-white text-purple-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">♾️</div>
                        <h2 className="text-3xl font-bold mb-2">名城線</h2>
                        <p className="text-purple-100 text-sm opacity-80">名古屋 環状線</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">栄・金山・瑞穂</div>
                    </motion.button>
                )}

                {/* Hankyu Kyoto Line Card */}
                {showHankyu && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hankyu_kyoto_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#800000] to-[#500000] border-[#c06060]/30 cursor-pointer"
                    >
                        {/* Maroon Gradient */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#800000] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">⚜️</div>
                        <h2 className="text-3xl font-bold mb-2 text-[#fff]">阪急京都線</h2>
                        <p className="text-white/80 text-sm">大阪梅田 ⇄ 京都河原町</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white">MAROON</div>
                    </motion.button>
                )}

                {/* SHOP Card */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onOpenShop}
                    className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-yellow-600 to-orange-700 border-yellow-400/30 cursor-pointer"
                >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    <div className="text-4xl mb-4 bg-white text-yellow-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🛒</div>
                    <h2 className="text-3xl font-bold mb-2">ショップ</h2>
                    <p className="text-yellow-100 text-sm opacity-80">マイル交換</p>
                    <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">お買い物</div>
                </motion.button>
            </div>

            <div className="mt-12 z-10 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 shadow-lg flex items-center gap-3">
                <span className="text-gray-300 text-sm">現在地</span>
                <span className="text-2xl font-bold text-white tracking-wider">{currentLocationName}</span>
                {lastStationId && (
                    <button
                        onClick={() => setShowMap(true)}
                        className="ml-4 text-2xl hover:scale-110 transition-transform"
                        title="地図で確認"
                    >
                        🗺️
                    </button>
                )}
            </div>

            {/* Intro Modal */}
            {showIntro && <IntroScreen onComplete={handleIntroComplete} />}

            {/* Roulette Modal */}
            {showRoulette && <StationRoulette onComplete={handleRouletteComplete} />}

            {/* Map Modal */}
            <AnimatePresence>
                {showMap && lastStationId && (
                    <StationMap
                        stationId={lastStationId}
                        onClose={() => setShowMap(false)}
                    />
                )}
            </AnimatePresence>
        </div >
    );
};

export default TitleScreen;
