import React from 'react';
import AdBanner from './AdBanner';
import { motion } from 'framer-motion';
import { formatDuration } from '../utils/formatting';

const ArrivalScreen = ({ station, onContinue, earnedMiles, totalMiles, elapsedTime, routeId, distance }) => {
    // Determine Line Color
    let lineColor = "bg-orange-500"; // Default JR Orange
    if (routeId) {
        if (routeId === 'chuo_main_line') lineColor = "bg-blue-600";
        if (routeId === 'chuo_rapid_line') lineColor = "bg-[#FF530D]";
        if (routeId === 'sobu_rapid_line') lineColor = "bg-blue-800";
        if (routeId === 'sobu_main_line') lineColor = "bg-yellow-500";
        if (routeId === 'yosan_line') lineColor = "bg-[#00AEEF]";
        if (routeId === 'kintetsu_kyoto_line') lineColor = "bg-[#800000]";
        if (routeId === 'hankyu_kyoto_line') lineColor = "bg-[#800000]";
        if (routeId === 'keihan_main_line') lineColor = "bg-[#009e57]";
        if (routeId.includes('shinkansen')) lineColor = "bg-blue-500";
        if (routeId === 'midosuji_line') lineColor = "bg-red-600";
    }
    return (
        <div className="h-screen w-full bg-rail-light text-rail-dark flex flex-col items-center p-8 relative overflow-y-auto scrollbar-hide">
            {/* Station Name Plate (Japanese Style) */}
            <div className="w-full max-w-3xl border-4 border-black bg-white p-6 mt-12 mb-12 shadow-2xl relative z-10">
                <div className="relative flex justify-center items-center text-center py-2 h-32 md:h-40">
                    <div className="absolute left-0 text-gray-400 text-lg md:text-xl font-bold whitespace-nowrap">◄ 前駅</div>

                    <div className="flex flex-col items-center justify-center w-3/4 max-w-lg z-10">
                        <h1 className={`font-bold mb-2 text-black tracking-widest whitespace-nowrap origin-center transform ${station?.nameJp?.length > 4
                            ? 'text-3xl md:text-5xl scale-x-75'
                            : 'text-5xl md:text-6xl'
                            }`}>{station?.nameJp}</h1>
                        <div className="text-xl md:text-2xl font-sans font-bold tracking-[0.2em]">{station?.name}</div>
                    </div>

                    <div className="absolute right-0 text-gray-400 text-lg md:text-xl font-bold whitespace-nowrap">次駅 ►</div>
                </div>
                {/* Line Color Strip */}
                <div className={`absolute bottom-0 left-0 right-0 h-4 ${lineColor}`}></div>
                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-gray-300 -z-10"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl z-10">
                {/* Result Card */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-bold mb-4 border-b pb-2">乗車レポート</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-600">集中時間</span>
                            <span className="font-bold text-2xl">{formatDuration(elapsedTime)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">獲得マイル</span>
                            <div className="text-right">
                                <span className="font-bold text-xl text-rail-accent block">{earnedMiles} miles</span>
                                <span className="text-xs text-gray-400 font-bold">合計: {totalMiles} miles</span>
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">移動距離</span>
                            <span className="font-bold">{distance ? distance.toFixed(1) : '0.0'} km</span>
                        </div>
                    </div>

                    <button
                        onClick={onContinue}
                        className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow transition-colors"
                    >
                        旅を続ける
                    </button>
                </div>

                {/* Station Poster (Ad) */}
                <div className="bg-white p-2 rounded-lg shadow-lg rotate-1">
                    <div className="bg-gray-100 h-full rounded border-2 border-gray-200 p-4 flex flex-col items-center justify-center relative">
                        <div className="absolute top-0 transform -translate-y-1/2 left-1/2 -translate-x-1/2 font-bold bg-white px-2 border border-gray-300 text-xs text-gray-500 shadow-sm">
                            <div className="bg-gray-800 rounded-2xl p-4 flex items-center justify-center">
                                <div className="w-full h-full min-h-[250px] flex items-center justify-center text-gray-500">
                                    {/* Ads removed to comply with AdSense Policy */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-400 to-transparent"></div>
        </div>
    );
};

export default ArrivalScreen;
