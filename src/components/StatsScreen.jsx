import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Clock, Map, Navigation } from 'lucide-react';
import { STATIONS } from '../data/trainData';
import { formatDuration } from '../utils/formatting';

const StatsScreen = ({ onBack, tripHistory = [], currentStationId, totalMiles, visitedStations }) => {
    const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'monthly'

    // Compute derived general statistics
    const stats = useMemo(() => {
        let totalTimeMinutes = 0;
        let totalDistance = 0;

        tripHistory.forEach(trip => {
            totalTimeMinutes += (trip.duration || 0);
            totalDistance += (trip.distance || 0);
        });

        return {
            totalTimeMinutes,
            totalDistance,
            tripCount: tripHistory.length,
            visitedCount: visitedStations.length,
        };
    }, [tripHistory, visitedStations]);

    // Compute Chart Data (Last 7 Days vs Last 6 Months)
    const chartData = useMemo(() => {
        const data = [];
        const now = new Date();
        const map = {};

        if (viewMode === 'daily') {
            // Last 7 days
            for (let i = 6; i >= 0; i--) {
                const d = new Date(now);
                d.setDate(d.getDate() - i);
                const key = `${d.getMonth() + 1}/${d.getDate()}`;
                data.push({ label: key, value: 0 });
                map[key] = data[data.length - 1];
            }

            tripHistory.forEach(trip => {
                const td = new Date(trip.date);
                const key = `${td.getMonth() + 1}/${td.getDate()}`;
                const target = map[key];
                if (target) {
                    target.value += (trip.duration || 0);
                }
            });
        } else {
            // Last 6 months
            for (let i = 5; i >= 0; i--) {
                const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const key = `${d.getFullYear()}/${d.getMonth() + 1}`;
                data.push({ label: key, value: 0, yearMonth: key });
                map[key] = data[data.length - 1];
            }

            tripHistory.forEach(trip => {
                const td = new Date(trip.date);
                const key = `${td.getFullYear()}/${td.getMonth() + 1}`;
                const target = map[key];
                if (target) {
                    target.value += (trip.duration || 0);
                }
            });
        }

        const maxVal = Math.max(...data.map(d => d.value), 10); // min 10 height scale so 1min trips show up better
        return { data, maxVal };

    }, [tripHistory, viewMode]);

    return (
        <div className="absolute inset-0 bg-gray-50 z-50 flex flex-col h-[100dvh] pb-[env(safe-area-inset-bottom)]">
            {/* Header */}
            <header className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white p-4 pt-[calc(env(safe-area-inset-top)+1rem)] shadow-lg flex items-center shrink-0">
                <button
                    onClick={onBack}
                    className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
                >
                    <ChevronLeft size={28} />
                </button>
                <div className="ml-2">
                    <h1 className="text-xl font-bold tracking-wider">レポート</h1>
                </div>
            </header>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 space-y-6">

                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white p-4 rounded-xl shadow-md border-l-4 border-purple-500">
                        <div className="flex items-center text-gray-500 mb-1">
                            <Clock size={16} className="mr-1" />
                            <span className="text-xs font-bold">累計作業時間</span>
                        </div>
                        <div className="text-2xl font-black text-gray-800">
                            {formatDuration(stats.totalTimeMinutes)}
                        </div>
                    </motion.div>

                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white p-4 rounded-xl shadow-md border-l-4 border-blue-500">
                        <div className="flex items-center text-gray-500 mb-1">
                            <Map size={16} className="mr-1" />
                            <span className="text-xs font-bold">累計移動距離</span>
                        </div>
                        <div className="text-2xl font-black text-gray-800">
                            <span className="text-blue-600 font-bold text-lg mr-1"></span>
                            {stats.totalDistance.toFixed(0)} <span className="text-sm">km</span>
                        </div>
                    </motion.div>

                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white p-4 rounded-xl shadow-md border-l-4 border-pink-500">
                        <div className="flex items-center text-gray-500 mb-1">
                            <Navigation size={16} className="mr-1" />
                            <span className="text-xs font-bold">総乗車回数</span>
                        </div>
                        <div className="text-2xl font-black text-gray-800">
                            {stats.tripCount} <span className="text-sm">回</span>
                        </div>
                    </motion.div>

                    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white p-4 rounded-xl shadow-md border-l-4 border-green-500">
                        <div className="flex items-center text-gray-500 mb-1">
                            <Map size={16} className="mr-1" />
                            <span className="text-xs font-bold">訪問駅数</span>
                        </div>
                        <div className="text-2xl font-black text-gray-800">
                            {stats.visitedCount} <span className="text-sm">駅</span>
                        </div>
                    </motion.div>
                </div>

                {/* Graph Section */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100">
                    <div className="flex justify-between items-center mb-6 border-b pb-2">
                        <h2 className="text-lg font-bold text-gray-800">集中時間の推移</h2>
                        <div className="bg-gray-100 rounded-lg p-1 flex shadow-inner">
                            <button
                                onClick={() => setViewMode('daily')}
                                className={`px-4 py-1 text-sm font-bold rounded-md transition-all ${viewMode === 'daily' ? 'bg-white shadow text-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                日別
                            </button>
                            <button
                                onClick={() => setViewMode('monthly')}
                                className={`px-4 py-1 text-sm font-bold rounded-md transition-all ${viewMode === 'monthly' ? 'bg-white shadow text-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                月別
                            </button>
                        </div>
                    </div>

                    {/* Bar Chart Assembly */}
                    <div className="h-48 flex items-end justify-between space-x-2 pt-4">
                        {chartData.data.map((item, idx) => {
                            const heightPct = Math.max((item.value / chartData.maxVal) * 100, 2); // min 2% so it shows a sliver
                            const isZero = item.value === 0;

                            return (
                                <div key={idx} className="flex-1 h-full flex flex-col justify-end items-center group">
                                    {/* Tooltip equivalent (visible on hover) */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold text-indigo-800 mb-1 bg-indigo-50 px-1 rounded">
                                        {formatDuration(item.value)}
                                    </div>

                                    {/* Bar Track */}
                                    <div className="w-full relative flex flex-col justify-end items-center h-full rounded-t-sm">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${heightPct}%` }}
                                            transition={{ duration: 0.5, delay: idx * 0.05 }}
                                            className={`w-full max-w-[40px] rounded-t-md transition-colors ${isZero ? 'bg-gray-200' : 'bg-gradient-to-t from-indigo-500 to-purple-400 group-hover:from-indigo-400 group-hover:to-purple-300'} shadow-sm`}
                                        >
                                            <div className="absolute top-0 inset-x-0 h-1 bg-white/30 rounded-t-md"></div>
                                        </motion.div>
                                    </div>

                                    {/* Label */}
                                    <div className="text-[10px] text-gray-500 mt-2 font-medium">
                                        {item.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* History List */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
                    <div className="p-4 border-b bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">最近の記録</h2>
                    </div>
                    {tripHistory.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p>まだ乗車記録がありません。</p>
                            <p className="text-sm mt-2">旅を始めて記録を残しましょう！</p>
                        </div>
                    ) : (
                        <div className="divide-y max-h-64 overflow-y-auto">
                            {[...tripHistory].reverse().slice(0, 10).map((trip, idx) => {
                                const fromStation = STATIONS[trip.from]?.nameJp || '不明';
                                const toStation = STATIONS[trip.to]?.nameJp || '不明';
                                const dateObj = new Date(trip.date);
                                const dateStr = `${dateObj.getMonth() + 1}/${dateObj.getDate()} ${dateObj.getHours()}:${dateObj.getMinutes().toString().padStart(2, '0')}`;

                                return (
                                    <div key={idx} className="p-4 hover:bg-gray-50 transition-colors flex justify-between items-center">
                                        <div>
                                            <div className="text-xs text-gray-400 mb-1">{dateStr}</div>
                                            <div className="font-bold text-gray-700 flex items-center">
                                                <span>{fromStation}</span>
                                                <ChevronLeft size={14} className="mx-1 text-gray-300 rotate-180" />
                                                <span>{toStation}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-lg font-black text-purple-600">{formatDuration(trip.duration)}</div>
                                            <div className="text-xs text-blue-500 font-bold">+{trip.earnedMiles} miles</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </motion.div>

            </div>
        </div>
    );
};

export default StatsScreen;
