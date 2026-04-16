import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { ROUTES, STATIONS } from '../data/trainData';
import { Mail, MessageCircle, Info } from 'lucide-react';
import InquiryModal from './InquiryModal';
import AdBanner from './AdBanner';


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

const TitleScreen = ({ onSelectLine, totalMiles = 0, onOpenShop, inventory = [], onOpenCollection, onOpenAbout, onOpenStats, visitedStations = [], onStationChange, currentStationId }) => {
    const [lastStationId, setLastStationId] = useState(currentStationId || localStorage.getItem('lastStationId'));
    const [showRoulette, setShowRoulette] = useState(false);
    const [showIntro, setShowIntro] = useState(false);
    const [showMap, setShowMap] = useState(false);
    const [showInquiry, setShowInquiry] = useState(false);


    const getRoute = (id) => ROUTES.find(r => r.id === id) || {};


    useEffect(() => {
        const storedStation = localStorage.getItem('lastStationId');
        if (storedStation) {
            setLastStationId(storedStation);
            if (onStationChange) onStationChange(storedStation); // Sync on mount if exists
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
        if (onStationChange) onStationChange(stationId); // Update App state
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
    const isYamanoteAllowed = !isValidStation || yamanoteStations.includes(lastStationId) || (STATIONS[lastStationId]?.linkedStation && yamanoteStations.includes(STATIONS[lastStationId].linkedStation));
    // Kyoto is in both, so includes() works.
    const isShinkansenAllowed = !isValidStation || shinkansenStations.includes(lastStationId) || sanyoStations.includes(lastStationId); // Sharing stations? No, direct checks.
    // But Shin-Osaka is in both. If at Shin-Osaka, both should be allowed?
    // sanyoStations has shin_osaka. shinkansenStations (Tokaido) has shin_osaka.
    const isTokaidoAllowed = !isValidStation || shinkansenStations.includes(lastStationId) || lastStationId === 'shin_osaka_m' || lastStationId === 'kyoto_sanin'; // Allow from San-in Kyoto
    const isSanyoAllowed = !isValidStation || sanyoStations.includes(lastStationId) ||
        lastStationId === 'shin_osaka_m' ||
        lastStationId === 'nishi_akashi_z' ||
        lastStationId === 'himeji_z' ||
        lastStationId === 'aioi_z' ||
        lastStationId === 'okayama_z' ||
        lastStationId === 'shin_kurashiki_z' ||
        lastStationId === 'fukuyama_z' ||
        lastStationId === 'mihara_z' ||
        lastStationId === 'hiroshima_z' ||
        lastStationId === 'tokuyama_z' ||
        lastStationId === 'shin_yamaguchi_z' ||
        lastStationId === 'asa_z' ||
        lastStationId === 'shin_shimonoseki_z';

    const isTohokuAllowed = !isValidStation || tohokuStations.includes(lastStationId);
    const isJoetsuAllowed = !isValidStation || joetsuStations.includes(lastStationId);
    const isHokurikuAllowed = !isValidStation || hokurikuStations.includes(lastStationId);
    const isYamagataAllowed = !isValidStation || yamagataStations.includes(lastStationId);
    const isAkitaAllowed = !isValidStation || akitaStations.includes(lastStationId);
    const isHokkaidoAllowed = !isValidStation || hokkaidoStations.includes(lastStationId);
    const isKyushuAllowed = !isValidStation || kyushuStations.includes(lastStationId);
    const isSetoOhashiAllowed = !isValidStation || setoOhashiStations.includes(lastStationId);

    // Kotoku Line Logic
    const kotokuStations = ROUTES.find(r => r.id === 'kotoku_line')?.stations || [];
    const isKotokuAllowed = !isValidStation || kotokuStations.includes(lastStationId) || lastStationId === 'takamatsu'; // Takamatsu is start
    const showKotoku = isKotokuAllowed;

    // Dosan Line Logic
    const dosanStations = ROUTES.find(r => r.id === 'dosan_line')?.stations || [];
    const isDosanAllowed = !isValidStation || dosanStations.includes(lastStationId) || lastStationId === 'tadotsu';
    const showDosan = isDosanAllowed;

    // Nippo Main Line Logic
    const nippoStations = ROUTES.find(r => r.id === 'nippo_main_line')?.stations || [];
    const isNippoAllowed = !isValidStation || nippoStations.includes(lastStationId) || lastStationId === 'kokura' || lastStationId === 'kagoshima_chuo';
    const showNippo = isNippoAllowed;

    // Explicit override for Okayama to allow Seto Ohashi from Sanyo arrival
    // If at Okayama, allow Seto Ohashi
    const isOkayama = lastStationId === 'okayama';
    const showSetoOhashi = isSetoOhashiAllowed || isOkayama;

    // Relay Kamome allows usage if at Hakata/Shin-Tosu (Kyushu) or Takeo-Onsen (NishiKyushu connection)
    const isRelayKamomeAllowed = !isValidStation || relayKamomeStations.includes(lastStationId);
    // Nishi Kyushu allows usage if at Takeo-Onsen or within line
    const isNishiKyushuAllowed = !isValidStation || nishiKyushuStations.includes(lastStationId);

    const ginzaStations = ROUTES.find(r => r.id === 'ginza_line')?.stations || [];
    const isGinzaAllowed = !isValidStation || ginzaStations.includes(lastStationId);

    const marunouchiStations = ROUTES.find(r => r.id === 'marunouchi_line')?.stations || [];
    const isMarunouchiAllowed = !isValidStation || marunouchiStations.includes(lastStationId);

    const branchStations = ['nakano_sakaue', 'nakano_shimbashi', 'nakano_fujimicho', 'honancho'];
    const isMarunouchiBranchAllowed = !isValidStation || branchStations.includes(lastStationId);

    const hibiyaStations = ROUTES.find(r => r.id === 'hibiya_line')?.stations || [];
    const isHibiyaAllowed = !isValidStation || hibiyaStations.includes(lastStationId);



    const metroTozaiStations = ROUTES.find(r => r.id === 'metro_tozai_line')?.stations || [];
    const isMetroTozaiAllowed = !isValidStation || metroTozaiStations.includes(lastStationId);

    const hanzomonStations = ROUTES.find(r => r.id === 'hanzomon_line')?.stations || [];
    const isHanzomonAllowed = !isValidStation || hanzomonStations.includes(lastStationId);

    const chiyodaStations = ROUTES.find(r => r.id === 'chiyoda_line')?.stations || [];
    const isChiyodaAllowed = !isValidStation || chiyodaStations.includes(lastStationId) || (STATIONS[lastStationId]?.linkedStation && chiyodaStations.includes(STATIONS[lastStationId].linkedStation));

    const yurakuchoStations = ROUTES.find(r => r.id === 'yurakucho_line')?.stations || [];
    const isYurakuchoAllowed = !isValidStation || yurakuchoStations.includes(lastStationId) || (STATIONS[lastStationId]?.linkedStation && yurakuchoStations.includes(STATIONS[lastStationId].linkedStation));

    const fukutoshinStations = ROUTES.find(r => r.id === 'fukutoshin_line')?.stations || [];
    const isFukutoshinAllowed = !isValidStation || fukutoshinStations.includes(lastStationId) || (STATIONS[lastStationId]?.linkedStation && fukutoshinStations.includes(STATIONS[lastStationId].linkedStation));

    const nambokuStations = ROUTES.find(r => r.id === 'namboku_line')?.stations || [];
    const isNambokuAllowed = !isValidStation || nambokuStations.includes(lastStationId) || (STATIONS[lastStationId]?.linkedStation && nambokuStations.includes(STATIONS[lastStationId].linkedStation));

    console.log('DEBUG: TitleScreen', {
        lastStationId,
        isValidStation,
        hasOtemachi: chiyodaStations.includes('otemachi'),
        isChiyodaAllowed,
        isYurakuchoAllowed,
        isFukutoshinAllowed,
        isNambokuAllowed
    });

    const showRelayKamome = isRelayKamomeAllowed;
    const showNishiKyushu = isNishiKyushuAllowed;

    const isKarasumaAllowed = lastStationId && (karasumaStations.includes(lastStationId) || lastStationId === 'karasuma' || lastStationId === 'kyoto_sanin'); // Allow from Kyoto (San-in)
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
        lastStationId === 'sanjo_keihan' || // Transfer from Tozai
        lastStationId === 'kintetsu_tambabashi' || // Transfer from Kintetsu
        lastStationId === 'momoyamagoryomae' // Transfer from Kintetsu (Link to Fushimi-Momoyama)
    );
    const showKeihan = isKeihanAllowed;

    // Tozai Line Logic
    const tozaiStations = ROUTES.find(r => r.id === 'tozai_line_kyoto')?.stations || [];
    // Allow if at Tozai station OR transfer points
    const isTozaiAllowed = lastStationId && (
        tozaiStations.includes(lastStationId) ||
        lastStationId === 'sanjo' || // Transfer from Keihan
        lastStationId === 'nijo_sanin' // Transfer from San-in Main Line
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

    // Yamatoji Line Logic
    const yamatojiStations = ROUTES.find(r => r.id === 'yamatoji_line')?.stations || [];
    const isYamatojiAllowed = lastStationId && (
        yamatojiStations.includes(lastStationId) ||
        lastStationId === 'tennoji' ||
        lastStationId === 'shin_imamiya'
    );
    const showYamatoji = isYamatojiAllowed;


    // Midosuji Line Logic
    const midosujiStations = ROUTES.find(r => r.id === 'midosuji_line')?.stations || [];
    const isMidosujiAllowed = lastStationId && (
        midosujiStations.includes(lastStationId) ||
        lastStationId === 'osaka' || // Transfer to Umeda
        lastStationId === 'osaka_umeda' || // Transfer to Umeda
        lastStationId === 'shin_osaka' || // Transfer from Shinkansen
        lastStationId === 'tennoji' || // Transfer from Loop/Hanwa
        lastStationId === 'yodoyabashi' ||
        lastStationId === 'kitahama'
    );
    const showMidosuji = isMidosujiAllowed;

    // Kintetsu Logic
    const kintetsuKyotoStations = ROUTES.find(r => r.id === 'kintetsu_kyoto_line')?.stations || [];
    const isKintetsuKyotoAllowed = lastStationId && (
        kintetsuKyotoStations.includes(lastStationId) ||
        lastStationId === 'kyoto' ||
        lastStationId === 'kintetsu_kyoto' ||
        lastStationId === 'tambabashi' ||
        lastStationId === 'yamato_saidaiji' ||
        lastStationId === 'kintetsu_nara'
    );
    const showKintetsuKyoto = isKintetsuKyotoAllowed;

    const kintetsuNaraStations = ROUTES.find(r => r.id === 'kintetsu_nara_line')?.stations || [];
    const isKintetsuNaraAllowed = lastStationId && (
        kintetsuNaraStations.includes(lastStationId) ||
        lastStationId === 'namba' ||
        lastStationId === 'kintetsu_namba' ||
        lastStationId === 'jr_namba' ||
        lastStationId === 'nankai_namba' ||
        lastStationId === 'yamato_saidaiji' ||
        lastStationId === 'kintetsu_nara'
    );
    const showKintetsuNara = isKintetsuNaraAllowed;

    // Nankai Main Line Logic
    const nankaiStations = ROUTES.find(r => r.id === 'nankai_main_line')?.stations || [];
    const isNankaiAllowed = lastStationId && (
        nankaiStations.includes(lastStationId) ||
        lastStationId === 'namba' ||
        lastStationId === 'kintetsu_namba' ||
        lastStationId === 'jr_namba' ||
        lastStationId === 'wakayama' // JR
    );
    const showNankai = isNankaiAllowed;

    // Sanyo Main Line Logic (Kobe - Shimonoseki)
    const sanyoMainStations = ROUTES.find(r => r.id === 'sanyo_main_line')?.stations || [];
    const isSanyoMainAllowed = lastStationId && (
        sanyoMainStations.includes(lastStationId) ||
        // Allow transfer from Sanyo Shinkansen stations
        lastStationId === 'shin_kobe' ||
        lastStationId === 'himeji' ||
        lastStationId === 'aioi' ||
        lastStationId === 'okayama' ||
        lastStationId === 'shin_kurashiki' ||
        lastStationId === 'fukuyama' ||
        lastStationId === 'shin_onomichi' ||
        lastStationId === 'mihara' ||
        lastStationId === 'higashi_hiroshima' ||
        lastStationId === 'hiroshima' ||
        lastStationId === 'shin_iwakuni' ||
        lastStationId === 'tokuyama' ||
        lastStationId === 'shin_yamaguchi' ||
        lastStationId === 'asa' ||
        lastStationId === 'shin_shimonoseki' ||
        lastStationId === 'kokura' ||
        lastStationId === 'hakata' ||
        lastStationId === 'hatabu_sanin' ||
        lastStationId === 'shimonoseki_sanin'
    );
    const showSanyoMain = isSanyoMainAllowed;

    // Tokaido Main Line Logic (Tokyo - Kobe)
    const tokaidoMainStations = ROUTES.find(r => r.id === 'tokaido_main_line')?.stations || [];
    const isTokaidoMainAllowed = lastStationId && (
        tokaidoMainStations.includes(lastStationId) ||
        lastStationId === 'kyoto_sanin' ||
        lastStationId === 'yamashina'
    );
    const showTokaidoMain = isTokaidoMainAllowed;

    // San-in Main Line Logic (Kyoto - Shimonoseki)
    const saninStations = ROUTES.find(r => r.id === 'sanin_main_line')?.stations || [];
    const isSaninAllowed = lastStationId && (
        saninStations.includes(lastStationId) ||
        lastStationId === 'kyoto' ||
        lastStationId === 'hatabu' ||
        lastStationId === 'shimonoseki' ||
        lastStationId === 'nijo'
    );
    const showSanin = isSaninAllowed;

    // Sobu Line (Rapid) Logic
    const sobuStations = ROUTES.find(r => r.id === 'sobu_rapid_line')?.stations || [];
    const isSobuAllowed = lastStationId && (
        sobuStations.includes(lastStationId) ||
        lastStationId === 'tokyo' ||
        lastStationId === 'kinshicho' ||
        lastStationId === 'chiba'
    );
    const showSobu = isSobuAllowed;

    // Joban Line Logic
    const jobanStations = ROUTES.find(r => r.id === 'joban_line')?.stations || [];
    const isJobanAllowed = lastStationId && (
        jobanStations.includes(lastStationId) ||
        lastStationId === 'ueno' ||
        lastStationId === 'nippori' ||
        lastStationId === 'shinagawa' ||
        lastStationId === 'tokyo'
    );
    const showJoban = isJobanAllowed;

    // Sobu Main Line Logic (Chiba - Choshi)
    // Allow if at Chiba or any Sobu Main station
    const sobuMainStations = ROUTES.find(r => r.id === 'sobu_main_line')?.stations || [];
    const isSobuMainAllowed = lastStationId && (
        sobuMainStations.includes(lastStationId) ||
        lastStationId === 'chiba' ||
        lastStationId === 'sakura' ||
        lastStationId === 'naruto' ||
        lastStationId === 'matsuo' ||
        lastStationId === 'yokoshiba' ||
        lastStationId === 'choshi'
    );
    const showSobuMain = isSobuMainAllowed;

    // Chuo Rapid Line Logic
    const chuoRapidStations = ROUTES.find(r => r.id === 'chuo_rapid_line')?.stations || [];
    const isChuoRapidAllowed = lastStationId && (
        chuoRapidStations.includes(lastStationId) ||
        lastStationId === 'tokyo' ||
        lastStationId === 'shinjuku' ||
        lastStationId === 'takao'
    );
    const showChuoRapid = isChuoRapidAllowed;

    // Chuo Main Line Logic
    const chuoMainStations = ROUTES.find(r => r.id === 'chuo_main_line')?.stations || [];
    const isChuoMainAllowed = lastStationId && (
        chuoMainStations.includes(lastStationId) ||
        lastStationId === 'takao' ||
        lastStationId === 'kofu' ||
        lastStationId === 'matsumoto' || // (Not implemented yet but good to have)
        lastStationId === 'shiojiri' ||
        lastStationId === 'nagoya'
    );
    const showChuoMain = isChuoMainAllowed;



    // Yosan Line Logic
    const yosanStations = ROUTES.find(r => r.id === 'yosan_line')?.stations || [];
    const yosanCoastStations = ROUTES.find(r => r.id === 'yosan_line_coast')?.stations || [];
    const isYosanAllowed = lastStationId && (
        yosanStations.includes(lastStationId) ||
        yosanCoastStations.includes(lastStationId)
    );
    const showYosan = isYosanAllowed;

    // Update Hankyu showing if at Gion-Shijo (Transfer to Kawaramachi)
    const isGionShijo = lastStationId === 'gion_shijo';
    const showHankyu = isHankyuAllowed || isShijo || isOsaka || isGionShijo;

    return (
        <div className="min-h-screen bg-[#333] flex flex-col items-center justify-center p-8 font-sans text-white relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

            {/* Top Left Area - Empty now (Inquiry moved to bottom) */}

            {/* Total Miles Display */}
            <div className="z-20 mb-6 md:absolute md:top-8 md:right-8 md:mb-0 flex gap-4">
                {/* Dev Reset Button */}


                <div className="flex gap-4">
                    <div className="bg-black/50 backdrop-blur border border-yellow-500/50 px-4 py-2 rounded-full flex items-center gap-2">
                        <span className="text-yellow-400 text-xs font-bold">MILES</span>
                        <span className="text-xl font-bold font-mono tracking-widest">{totalMiles.toLocaleString()}</span>
                    </div>
                    {/* Conquest Rate (Shop Items) */}
                    <div className="bg-black/50 backdrop-blur border border-cyan-500/50 px-4 py-2 rounded-full flex items-center gap-2">
                        <span className="text-cyan-400 text-xs font-bold">制覇率</span>
                        <span className="text-xl font-bold font-mono tracking-widest">
                            {(() => {
                                const customItems = (() => {
                                    try { return JSON.parse(localStorage.getItem('shopItems') || '[]'); } catch { return []; }
                                })();
                                const itemsSet = new Set();
                                // 1. Hardcoded / Loaded Stations
                                Object.values(STATIONS).forEach(s => {
                                    if (s.shop) s.shop.forEach(i => itemsSet.add(i.id));
                                });
                                // 2. Custom
                                customItems.forEach(i => itemsSet.add(i.id));

                                const totalShopItems = itemsSet.size;

                                // Filter inventory to only count items that currently exist
                                const ownedUniqueItems = new Set(
                                    inventory
                                        .filter(item => itemsSet.has(item.id))
                                        .map(item => item.id)
                                ).size;

                                return totalShopItems > 0 ? Math.round((ownedUniqueItems / totalShopItems) * 100) : 0;
                            })()}%
                        </span>
                    </div>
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


                {/* Current Location Display */}
                <div className="mt-6 inline-flex bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 shadow-lg items-center gap-3">
                    <span className="text-gray-300 text-xs text-left">現在地</span>
                    <span className="text-xl font-bold text-white tracking-wider">{currentLocationName}</span>
                    {lastStationId && (
                        <button
                            onClick={() => setShowMap(true)}
                            className="ml-2 text-xl hover:scale-110 transition-transform"
                            title="地図で確認"
                        >
                            🗺️
                        </button>
                    )}
                </div>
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
                        <p className="text-blue-100 text-sm opacity-80">{getRoute('tokaido_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('tokaido_shinkansen').company}</div>
                    </motion.button>
                )}

                {/* Higashiyama Line Card */}
                {(isValidStation && (
                    lastStationId === 'nagoya' ||
                    lastStationId === 'sakae' ||
                    lastStationId === 'imaike' ||
                    lastStationId === 'motoyama' ||
                    ROUTES.find(r => r.id === 'higashiyama_line')?.stations.includes(lastStationId)
                )) && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectLine('higashiyama_line')}
                            className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-yellow-400 to-yellow-600 border-yellow-400/30 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <div className="text-4xl mb-4 bg-white text-yellow-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                            <h2 className="text-3xl font-bold mb-2">東山線</h2>
                            <p className="text-yellow-100 text-sm opacity-80">{getRoute('higashiyama_line').range}</p>
                            <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('higashiyama_line').company}</div>
                        </motion.button>
                    )}

                {/* Tsurumai Line Card */}
                {(isValidStation && (
                    lastStationId === 'kami_otai' ||
                    lastStationId === 'marunouchi' ||
                    lastStationId === 'fushimi' ||
                    lastStationId === 'kamimaezu' ||
                    lastStationId === 'tsurumai' ||
                    lastStationId === 'gokiso' ||
                    lastStationId === 'yagoto' ||
                    lastStationId === 'akaike' ||
                    ROUTES.find(r => r.id === 'tsurumai_line')?.stations.includes(lastStationId)
                )) && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectLine('tsurumai_line')}
                            className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-400 to-cyan-500 border-cyan-400/30 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <div className="text-4xl mb-4 bg-white text-cyan-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                            <h2 className="text-3xl font-bold mb-2">鶴舞線</h2>
                            <p className="text-cyan-100 text-sm opacity-80">{getRoute('tsurumai_line').range}</p>
                            <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('tsurumai_line').company}</div>
                        </motion.button>
                    )}

                {/* Meiko Line Card */}
                {(isValidStation && (
                    lastStationId === 'kanayama' ||
                    lastStationId === 'nagoyako' ||
                    ROUTES.find(r => r.id === 'meiko_line')?.stations.includes(lastStationId)
                )) && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectLine('meiko_line')}
                            className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-purple-500 to-indigo-600 border-purple-400/30 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <div className="text-4xl mb-4 bg-white text-purple-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                            <h2 className="text-3xl font-bold mb-2">名港線</h2>
                            <p className="text-purple-100 text-sm opacity-80">{getRoute('meiko_line').range}</p>
                            <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('meiko_line').company}</div>
                        </motion.button>
                    )}

                {/* Kami-iida Line Card */}
                {(isValidStation && (
                    lastStationId === 'heian_dori' ||
                    lastStationId === 'kami_iida' ||
                    ROUTES.find(r => r.id === 'kamiiida_line')?.stations.includes(lastStationId)
                )) && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onSelectLine('kamiiida_line')}
                            className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-pink-400 to-pink-600 border-pink-400/30 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            <div className="text-4xl mb-4 bg-white text-pink-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                            <h2 className="text-3xl font-bold mb-2">上飯田線</h2>
                            <p className="text-pink-100 text-sm opacity-80">{getRoute('kamiiida_line').range}</p>
                            <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('kamiiida_line').company}</div>
                        </motion.button>
                    )}

                {/* Sanyo Main Line Card */}
                {showSanyoMain && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sanyo_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-600 to-blue-800 border-blue-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2">山陽本線</h2>
                        <p className="text-blue-100 text-sm opacity-80">{getRoute('sanyo_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('sanyo_main_line').company}</div>
                    </motion.button>
                )}

                {/* San-in Main Line Card */}
                {showSanin && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sanin_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-indigo-600 to-purple-700 border-indigo-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-indigo-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🌊</div>
                        <h2 className="text-3xl font-bold mb-2">山陰本線</h2>
                        <p className="text-indigo-100 text-sm opacity-80">{getRoute('sanin_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('sanin_main_line').company}</div>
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
                        <p className="text-indigo-100 text-sm opacity-80">{getRoute('sanyo_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('sanyo_shinkansen').company}</div>
                    </motion.button>
                )}



                {/* Kotoku Line Card */}
                {showKotoku && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('kotoku_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-green-600 to-lime-600 border-green-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-green-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2 text-white">高徳線</h2>
                        <p className="text-green-100 text-sm opacity-80">{getRoute('kotoku_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('kotoku_line').company}</div>
                    </motion.button>
                )}

                {/* Dosan Line Card */}
                {showDosan && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('dosan_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-pink-600 to-rose-600 border-pink-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-pink-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2 text-white">土讃線</h2>
                        <p className="text-pink-100 text-sm opacity-80">{getRoute('dosan_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('dosan_line').company}</div>
                    </motion.button>
                )}

                {/* Nippo Main Line Card */}
                {showNippo && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('nippo_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-700 to-cyan-600 border-blue-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2 text-white">日豊本線</h2>
                        <p className="text-blue-100 text-sm opacity-80">{getRoute('nippo_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('nippo_main_line').company}</div>
                    </motion.button>
                )}

                {/* Seto-Ohashi Line Card */}
                {showSetoOhashi && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('seto_ohashi_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-sky-600 to-blue-700 border-sky-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2 text-white">瀬戸大橋線</h2>
                        <p className="text-sky-100 text-sm opacity-80">{getRoute('seto_ohashi_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('seto_ohashi_line').company}</div>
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
                        <p className="text-gray-100 text-sm opacity-80">{getRoute('relay_kamome').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('relay_kamome').company}</div>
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
                        <p className="text-red-100 text-sm opacity-80">{getRoute('nishi_kyushu_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('nishi_kyushu_shinkansen').company}</div>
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
                        <p className="text-red-100 text-sm opacity-80">{getRoute('kyushu_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('kyushu_shinkansen').company}</div>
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
                        <p className="text-teal-100 text-sm opacity-80">{getRoute('joetsu_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('joetsu_shinkansen').company}</div>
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
                        <p className="text-orange-100 text-sm opacity-80">{getRoute('hokuriku_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('hokuriku_shinkansen').company}</div>
                    </motion.button>
                )}

                {/* Tokaido Main Line Card */}
                {showTokaidoMain && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('tokaido_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-500 to-green-600 border-orange-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2">東海道本線</h2>
                        <p className="text-white text-sm opacity-90 font-bold">{getRoute('tokaido_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white">{getRoute('tokaido_main_line').company}</div>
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
                        <p className="text-orange-100 text-sm opacity-80">{getRoute('osaka_loop_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('osaka_loop_line').company}</div>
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
                        <p className="text-orange-100 text-sm opacity-80">{getRoute('hanwa_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('hanwa_line').company}</div>
                    </motion.button>
                )}

                {/* Yamatoji Line Card */}
                {showYamatoji && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('yamatoji_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#009944] to-[#006633] border-green-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#009944] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🦌</div>
                        <h2 className="text-3xl font-bold mb-2 text-white text-shadow-sm shadow-black/50">大和路線</h2>
                        <p className="text-green-100 text-sm opacity-80 font-bold">{getRoute('yamatoji_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('yamatoji_line').company}</div>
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
                        <p className="text-red-100 text-sm opacity-80">{getRoute('midosuji_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('midosuji_line').company}</div>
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
                        <p className="text-green-100 text-sm opacity-80">{getRoute('keihan_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('keihan_main_line').company}</div>
                    </motion.button>
                )}

                {/* Kyoto Tozai Line Card */}
                {showTozai && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('tozai_line_kyoto')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-600 to-red-600 border-orange-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚇</div>
                        <h2 className="text-3xl font-bold mb-2">地下鉄東西線</h2>
                        <p className="text-orange-100 text-sm opacity-80">{getRoute('tozai_line_kyoto').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('tozai_line_kyoto').company}</div>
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
                        <p className="text-pink-100 text-sm opacity-80">{getRoute('akita_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('akita_shinkansen').company}</div>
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
                        <p className="text-purple-100 text-sm opacity-80">{getRoute('hokkaido_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('hokkaido_shinkansen').company}</div>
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
                        <p className="text-emerald-100 text-sm opacity-80">{getRoute('tohoku_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('tohoku_shinkansen').company}</div>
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
                        <p className="text-purple-100 text-sm opacity-80">{getRoute('yamagata_shinkansen').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('yamagata_shinkansen').company}</div>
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
                        <p className="text-green-100 text-sm opacity-80">{getRoute('yamanote_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('yamanote_line').company}</div>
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
                        <p className="text-emerald-100 text-sm opacity-80">{getRoute('karasuma_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('karasuma_line').company}</div>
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
                        <p className="text-red-100 text-sm opacity-80">{getRoute('sakura_dori_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('sakura_dori_line').company}</div>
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
                        <p className="text-purple-100 text-sm opacity-80">{getRoute('meijo_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('meijo_line').company}</div>
                    </motion.button>
                )}

                {/* Ginza Line Card */}
                {isGinzaAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('ginza_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-400 to-yellow-500 border-yellow-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-600 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">銀座線</h2>
                        <p className="text-yellow-100 text-sm opacity-80">{getRoute('ginza_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('ginza_line').company}</div>
                    </motion.button>
                )}

                {/* Marunouchi Line Card */}
                {isMarunouchiAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('marunouchi_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-500 to-red-700 border-red-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-red-600 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">丸ノ内線</h2>
                        <p className="text-red-100 text-sm opacity-80">{getRoute('marunouchi_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('marunouchi_line').company}</div>
                    </motion.button>
                )}

                {/* Marunouchi Branch Card */}
                {isMarunouchiBranchAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('marunouchi_branch')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-red-400 to-orange-500 border-red-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-red-500 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">方南町支線</h2>
                        <p className="text-red-100 text-sm opacity-80">{getRoute('marunouchi_branch').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('marunouchi_branch').company}</div>
                    </motion.button>
                )}

                {/* Hibiya Line Card */}
                {isHibiyaAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hibiya_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-gray-300 to-gray-500 border-gray-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-gray-500 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2 text-gray-800">日比谷線</h2>
                        <p className="text-gray-700 text-sm opacity-80">{getRoute('hibiya_line').range}</p>
                        <div className="mt-6 bg-gray-800/10 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-gray-700">{getRoute('hibiya_line').company}</div>
                    </motion.button>
                )}

                {/* Tozai Line Card */}
                {isMetroTozaiAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('metro_tozai_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-sky-400 to-blue-500 border-sky-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-sky-500 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">東西線</h2>
                        <p className="text-sky-100 text-sm opacity-80">{getRoute('metro_tozai_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('metro_tozai_line').company}</div>
                    </motion.button>
                )}

                {/* Hanzomon Line Card */}
                {isHanzomonAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('hanzomon_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-purple-500 to-indigo-600 border-purple-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-purple-600 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">半蔵門線</h2>
                        <p className="text-purple-100 text-sm opacity-80">{getRoute('hanzomon_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('hanzomon_line').company}</div>
                    </motion.button>
                )}

                {/* Chiyoda Line Card */}
                {isChiyodaAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('chiyoda_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-500 to-green-600 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">千代田線</h2>
                        <p className="text-emerald-100 text-sm opacity-80">{getRoute('chiyoda_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('chiyoda_line').company}</div>
                    </motion.button>
                )}

                {/* Yurakucho Line Card */}
                {isYurakuchoAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('yurakucho_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-yellow-600 to-yellow-700 border-yellow-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-yellow-500 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">有楽町線</h2>
                        <p className="text-yellow-100 text-sm opacity-80">{getRoute('yurakucho_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('yurakucho_line').company}</div>
                    </motion.button>
                )}

                {/* Fukutoshin Line Card */}
                {isFukutoshinAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('fukutoshin_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-amber-800 to-amber-950 border-amber-700/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-amber-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">副都心線</h2>
                        <p className="text-amber-100 text-sm opacity-80">{getRoute('fukutoshin_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('fukutoshin_line').company}</div>
                    </motion.button>
                )}

                {/* Namboku Line Card */}
                {isNambokuAllowed && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('namboku_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-500 to-teal-700 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-emerald-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">Ⓜ️</div>
                        <h2 className="text-3xl font-bold mb-2">南北線</h2>
                        <p className="text-emerald-100 text-sm opacity-80">{getRoute('namboku_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest">{getRoute('namboku_line').company}</div>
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
                        <p className="text-white/80 text-sm">{getRoute('hankyu_kyoto_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white">{getRoute('hankyu_kyoto_line').company}</div>
                    </motion.button>
                )}




                {/* Joban Line Card */}
                {showJoban && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('joban_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-emerald-600 to-green-700 border-emerald-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-emerald-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-3xl font-bold mb-2 text-white">常磐線</h2>
                        <p className="text-emerald-100 text-sm opacity-80">{getRoute('joban_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white">{getRoute('joban_line').company}</div>
                    </motion.button>
                )}

                {/* Sobu Line Card */}
                {showSobu && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sobu_rapid_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-blue-700 to-indigo-800 border-yellow-200/50 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-blue-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-2xl font-bold mb-2 text-white">総武快速線</h2>
                        <p className="text-blue-100 text-sm opacity-80">{getRoute('sobu_rapid_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-yellow-100">{getRoute('sobu_rapid_line').company}</div>
                    </motion.button>
                )}

                {/* Sobu Main Line Card */}
                {showSobuMain && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('sobu_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-yellow-500 to-yellow-600 border-yellow-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-yellow-800 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-2xl font-bold mb-2 text-white text-shadow-sm shadow-black/50">総武本線</h2>
                        <p className="text-yellow-100 text-sm opacity-80 font-bold">{getRoute('sobu_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('sobu_main_line').company}</div>
                    </motion.button>
                )}

                {/* Yosan Line Card */}
                {showYosan && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('yosan_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#00AEEF] to-[#008CBA] border-cyan-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#00AEEF] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🌊</div>
                        <h2 className="text-2xl font-bold mb-2 text-white text-shadow-sm shadow-black/50">予讃線</h2>
                        <p className="text-cyan-100 text-sm opacity-80 font-bold">{getRoute('yosan_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('yosan_line').company}</div>
                    </motion.button>
                )}


                {/* Chuo Rapid Line Card */}
                {showChuoRapid && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('chuo_rapid_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-orange-500 to-orange-600 border-orange-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-orange-700 w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🚃</div>
                        <h2 className="text-2xl font-bold mb-2 text-white text-shadow-sm shadow-black/50">中央快速線</h2>
                        <p className="text-orange-100 text-sm opacity-80 font-bold">{getRoute('chuo_rapid_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('chuo_rapid_line').company}</div>
                    </motion.button>
                )}

                {/* Chuo Main Line Card */}
                {showChuoMain && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('chuo_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#007AC9] to-[#005C99] border-blue-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#005C99] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">⛰️</div>
                        <h2 className="text-2xl font-bold mb-2 text-white text-shadow-sm shadow-black/50">中央本線</h2>
                        <p className="text-blue-100 text-sm opacity-80 font-bold">{getRoute('chuo_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('chuo_main_line').company}</div>
                    </motion.button>
                )}

                {/* Kintetsu Kyoto Line Card */}
                {/* Kintetsu Kyoto Line Card */}
                {showKintetsuKyoto && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('kintetsu_kyoto_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#800000] to-[#600000] border-red-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#800000] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">⛩️</div>
                        <h2 className="text-2xl font-bold mb-2 text-white">近鉄京都線</h2>
                        <p className="text-red-100 text-sm opacity-80">{getRoute('kintetsu_kyoto_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('kintetsu_kyoto_line').company}</div>
                    </motion.button>
                )}

                {/* Kintetsu Nara Line Card */}
                {showKintetsuNara && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('kintetsu_nara_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#A00000] to-[#700000] border-red-300/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#A00000] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🦌</div>
                        <h2 className="text-2xl font-bold mb-2 text-white">近鉄奈良線</h2>
                        <p className="text-red-100 text-sm opacity-80">{getRoute('kintetsu_nara_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('kintetsu_nara_line').company}</div>
                    </motion.button>
                )}

                {/* Nankai Main Line Card */}
                {showNankai && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelectLine('nankai_main_line')}
                        className="group w-full max-w-xs md:w-80 p-6 md:p-8 rounded-2xl shadow-2xl border-4 flex flex-col items-center text-center relative overflow-hidden transition-all bg-gradient-to-br from-[#005BAC] to-[#003F78] border-blue-400/30 cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                        <div className="text-4xl mb-4 bg-white text-[#005BAC] w-16 h-16 rounded-full flex items-center justify-center font-bold shadow-lg">🌊</div>
                        <h2 className="text-2xl font-bold mb-2 text-white">南海本線</h2>
                        <p className="text-blue-100 text-sm opacity-80">{getRoute('nankai_main_line').range}</p>
                        <div className="mt-6 bg-white/20 px-4 py-1 rounded-full text-xs font-bold tracking-widest text-white border border-white/20">{getRoute('nankai_main_line').company}</div>
                    </motion.button>
                )}

                {/* Top-Left App Info & Inquiry Buttons */}
                <div className="fixed top-20 left-4 z-50 flex flex-col gap-3">
                    <button
                        onClick={onOpenAbout}
                        className="bg-black/60 backdrop-blur border border-white/20 p-3 rounded-full shadow-lg hover:bg-cyan-700 transition-colors text-white"
                        title="アプリ情報"
                    >
                        <Info size={20} />
                    </button>
                    <button
                        onClick={() => setShowInquiry(true)}
                        className="bg-black/60 backdrop-blur border border-white/20 p-3 rounded-full shadow-lg hover:bg-cyan-700 transition-colors text-white"
                        title="お問い合わせ・要望"
                    >
                        <MessageCircle size={20} />
                    </button>
                </div>

                {/* --- AdSense Landing Page Content Area --- */}
                <div className="w-full max-w-4xl mx-auto mt-12 bg-white/5 rounded-3xl p-6 md:p-12 backdrop-blur-sm border border-white/10 text-left mb-8">
                    <h2 className="text-3xl md:text-4xl font-black mb-6 text-white text-center">TRAINFOCUS とは？</h2>
                    <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8">
                        TRAINFOCUS（トレインフォーカス）は、<strong className="text-white">「作業の集中」と「バーチャル旅行」を融合させた、新感覚の生産性向上・ポモドーロアプリ</strong>です。
                        勉強、執筆、プログラミング、読書など、あなたが目の前のタスクに集中した時間を「列車の乗車時間」と「移動距離」に変換し、日本全国の鉄道路線をリアルに再現したマップ上を旅することができます。
                    </p>

                    <div className="my-8">
                        <AdBanner slotId="5243582495" className="rounded-xl overflow-hidden shadow-2xl" />
                    </div>

                    <h3 className="text-2xl font-bold mb-4 text-white border-b border-white/20 pb-2">なぜ「スマホを触らない時間」が旅行になるのか？</h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        現代人はスマートフォンやSNSの通知によって、常に集中力を削がれる環境に生きています。一度途切れた集中力を元に戻すには、平均して約23分かかるとも言われています。
                        TRAINFOCUSは、<strong className="text-white">「スマホを裏返して作業に没頭している時間」</strong>だけ、列車が次の駅へ向かって進む仕組み（ポモドーロ・テクニックの応用）を採用しました。スマホを触ってしまえば旅行はそこで中断してしまいます。
                    </p>

                    <h3 className="text-2xl font-bold mb-4 text-white border-b border-white/20 pb-2">実在する路線の緻密なデータ</h3>
                    <p className="text-gray-300 leading-relaxed mb-8">
                        東海道新幹線、山手線といった大動脈はもちろん、瀬戸大橋線や予讃線など、日本各地の魅力的なローカル線も多数収録。
                        各駅間の正確なキロ数に基づき、実際の列車の所要時間や速度を感じながら「バーチャル乗車」を体験できます。
                        集中した時間に応じてマイレージ（マイル）が貯まり、主要駅の「駅ナカショップ」でご当地のお土産（アイテム）を購入し、図鑑にコレクションしていく楽しみも搭載しています。
                    </p>

                    <div className="my-8 pb-32">
                        <AdBanner slotId="5243582495" className="rounded-xl overflow-hidden shadow-2xl" />
                    </div>
                </div>
            </div>

            {/* Bottom Navigation Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-sm">
                <div className="max-w-md mx-auto flex items-center justify-around bg-black/40 border border-white/10 rounded-2xl p-2 shadow-2xl backdrop-blur-md">
                    {/* SHOP */}
                    <button
                        onClick={onOpenShop}
                        className="flex flex-col items-center gap-1 group relative py-1 px-4"
                    >
                        <div className="relative">
                            <div className="text-2xl group-hover:scale-110 transition-transform">🛒</div>
                            {(() => {
                                const currentStation = lastStationId ? STATIONS[lastStationId] : null;
                                if (!currentStation || !currentStation.shop) return null;
                                const ownedIds = new Set(inventory.map(i => i.id));
                                const unpurchasedCount = currentStation.shop.filter(item => !ownedIds.has(item.id)).length;
                                return unpurchasedCount > 0 && (
                                    <div className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold h-4 min-w-[16px] flex items-center justify-center px-1 rounded-full shadow-lg animate-pulse">
                                        {unpurchasedCount}
                                    </div>
                                );
                            })()}
                        </div>
                        <span className="text-[10px] font-bold text-gray-300">ショップ</span>
                    </button>

                    {/* COLLECTION */}
                    <button
                        onClick={onOpenCollection}
                        className="flex flex-col items-center gap-1 group py-1 px-4"
                    >
                        <div className="text-2xl group-hover:scale-110 transition-transform">📒</div>
                        <span className="text-[10px] font-bold text-gray-300">コレクション</span>
                    </button>

                    {/* STATS (Reports) */}
                    <button
                        onClick={onOpenStats}
                        className="flex flex-col items-center gap-1 group py-1 px-4"
                    >
                        <div className="text-2xl group-hover:scale-110 transition-transform">📊</div>
                        <span className="text-[10px] font-bold text-gray-300">レポート</span>
                    </button>
                </div>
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
            {/* Inquiry Modal */}
            <InquiryModal isOpen={showInquiry} onClose={() => setShowInquiry(false)} />


        </div >
    );
};

export default TitleScreen;
