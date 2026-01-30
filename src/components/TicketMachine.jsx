import React, { useState } from 'react';
import { ROUTES, STATIONS } from '../data/trainData';
import Ticket from './Ticket';
import { motion } from 'framer-motion';
import { formatDuration } from '../utils/formatting';

const TicketMachine = ({ onTicketPurchase, selectedRouteId, onBack }) => {
    // Resume from last station if available
    const lastStationId = localStorage.getItem('lastStationId');

    // Find Route object first
    const route = ROUTES.find(r => r.id === selectedRouteId) || ROUTES[0];
    const stations = route.stations.map(id => STATIONS[id]);

    // Determine starting station: Direct match or Transfer match
    let startStationId = null;
    if (lastStationId) {
        if (route.stations.includes(lastStationId)) {
            startStationId = lastStationId;
        } else {
            // Check for transfers (e.g. Shijo -> Karasuma)
            const lastStation = STATIONS[lastStationId];
            if (lastStation && lastStation.transfer) {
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

    // "Midori" Colors
    const JR_GREEN = '#00ac6b';
    const BG_GRAY = '#e6e6e6';
    const BTN_SHADOW = '#999';

    const handleStationSelect = (stationId) => {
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

        if (selectedRouteId === 'karasuma_line') {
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
        } else if (selectedRouteId === 'tohoku_shinkansen') {
            // Override Ueno (Yamanote 31.0 -> Tohoku 3.6)
            if (from.id === 'ueno') fromKm = 3.6;
            if (to.id === 'ueno') toKm = 3.6;
        }

        // Calculate Distance
        let distance = Math.abs(toKm - fromKm);

        // Handle Loop Line (Yamanote & Meijo) wrap-around distance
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

        if (selectedRouteId === 'tokaido_shinkansen' || selectedRouteId === 'tohoku_shinkansen' || selectedRouteId === 'sanyo_shinkansen' || selectedRouteId === 'joetsu_shinkansen' || selectedRouteId === 'hokuriku_shinkansen' || selectedRouteId === 'yamagata_shinkansen' || selectedRouteId === 'akita_shinkansen' || selectedRouteId === 'hokkaido_shinkansen' || selectedRouteId === 'kyushu_shinkansen' || selectedRouteId === 'nishi_kyushu_shinkansen') {
            // Shinkansen Speed
            if (distance < 50) {
                // Short hops (slow start/stop): ~100km/h avg -> 0.6 min/km
                duration = Math.ceil(distance * 0.6);
            } else {
                // Long haul: ~200km/h avg (Hikari/Kodama mix) -> 0.3 min/km
                duration = Math.ceil(distance * 0.3);
            }
        } else if (selectedRouteId === 'seto_ohashi_line' || selectedRouteId === 'relay_kamome') {
            // Rapid Marine Liner / Relay Kamome (Express): ~80-100km/h -> 1.0 min/km (approx)
            // Relay Kamome is Limited Express, so maybe slightly faster than Rapid? Say 0.7 or 0.8 is fine.
            duration = Math.ceil(distance * 0.8);
        } else if (selectedRouteId === 'hanwa_line') {
            // Hanwa Kishuji Rapid: ~60km/h avg (many stops) -> 1.2 min/km
            duration = Math.ceil(distance * 1.2);
        } else if (selectedRouteId === 'hankyu_kyoto_line' || selectedRouteId === 'keihan_main_line') {
            // Hankyu: ~47.7km -> 45 mins (Tokkyu)
            // Keihan: ~51.6km -> 55 mins (Tokkyu)
            // Multiplier 1.1 is good balance
            duration = Math.ceil(distance * 1.1);
        } else if (selectedRouteId === 'midosuji_line') {
            // Midosuji: Esaka-Nakamozu (~24km) -> ~40mins.
            // approx 1.7 - 1.8 min/km
            duration = Math.ceil(distance * 1.8);
        } else {
            // Subway / Local (Karasuma): ~30-40km/h -> 1.8 min/km
            // + penalty for stops? Simple multiplier is fine.
            duration = Math.ceil(distance * 2.2);
        }

        // Minimum 1 min
        duration = Math.max(1, duration + 2); // +2 mins for initial wait/boarding

        let scenery = 'nature';
        const cityStations = ['tokyo', 'shinagawa', 'shin_yokohama', 'nagoya', 'kyoto', 'shin_osaka', 'shinjuku', 'shibuya', 'ikebukuro', 'shijo', 'karasumaoike'];
        if (cityStations.includes(to.id) || cityStations.includes(from.id)) {
            scenery = 'city';
        }

        // Karasuma is all tunnel/city mostly, but defined as 'city' scenery generally.
        if (selectedRouteId === 'karasuma_line') scenery = 'city'; // Subway is underground (use dark/tunnel scenery?)
        // Actually JourneyView handles 'tunnel'? No, just 'city', 'nature', 'sea', 'fuji'.
        // We will default Karasuma to 'city' (aka dark/lights) or add 'tunnel' later if supported. 
        // For now 'city' is fine.

        return { from: departureStationId, to: destinationStationId, nameJp: route.nameJp, duration, scenery };
    };

    const journeyData = getJourneyData();

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#333] p-4 font-sans">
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
                            <div className={`px-2 py-1 rounded ${step === 'departure' ? 'bg-yellow-200 border border-yellow-400' : ''}`}>
                                乗車駅: {departureStationId ? STATIONS[departureStationId].nameJp : '未選択'}
                            </div>
                            <div className="text-gray-400">▶</div>
                            <div className={`px-2 py-1 rounded ${step === 'destination' ? 'bg-yellow-200 border border-yellow-400' : ''}`}>
                                降車駅: {destinationStationId ? STATIONS[destinationStationId].nameJp : '未選択'}
                            </div>
                        </div>

                        {/* Main Content Area - SCROLLABLE */}
                        <div className="flex-1 p-6 relative bg-[#f0f0f0] overflow-y-auto">

                            {/* Confirm Screen Ticket Preview */}
                            {step === 'confirm' && journeyData && (
                                <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in fade-in zoom-in duration-300">
                                    <div className="text-2xl font-bold text-[#333]">以下の内容で発券しますか？</div>
                                    {/* Responsive Container for Ticket */}
                                    <div className="w-full flex justify-center overflow-hidden py-2">
                                        <div className="transform scale-90 md:scale-100 origin-center">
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
                                    {stations.map((station) => {
                                        if (!station) return null; // Safety check

                                        // Check for transfers (exists in other routes OR mapped transfer)
                                        const isTransfer = ROUTES.some(r => {
                                            if (r.id === selectedRouteId) return false;
                                            // Direct ID match
                                            if (r.stations.includes(station.id)) return true;
                                            // Mapped transfer match
                                            if (station.transfer && station.transfer.some(tid => r.stations.includes(tid))) return true;
                                            return false;
                                        });

                                        const isDisabled = step === 'destination' && station.id === departureStationId;
                                        // Mimic 3D button styling
                                        return (
                                            <button
                                                key={station.id}
                                                onClick={() => {
                                                    console.log("Selected:", station.id);
                                                    !isDisabled && handleStationSelect(station.id);
                                                }}
                                                disabled={isDisabled}
                                                className={`
                                        relative group h-24 rounded-lg border-2 cursor-pointer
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
                                                <span className="text-xl">{station.nameJp}</span>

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
