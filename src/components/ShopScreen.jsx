import React, { useState } from 'react';
import AdBanner from './AdBanner';
import { motion, AnimatePresence } from 'framer-motion';
import { STATIONS } from '../data/trainData';
import { getRegionalItems } from '../utils/shopUtils';

const ShopScreen = ({ miles, onBack, inventory = [], onPurchase, stationId, initialTab = 'shop' }) => {

    // Helper to determine shop items based on region/location
    // Now imported from utils
    // const getRegionalItems = ... (Removed)

    const [activeTab, setActiveTab] = useState(initialTab); // 'shop' | 'collection'
    const stationData = stationId ? STATIONS[stationId] : null;

    const station = stationData;
    const [customItems, setCustomItems] = useState([]);

    // Restore: Load custom items from local storage (User "More back" request)
    React.useEffect(() => {
        try {
            const saved = localStorage.getItem('shopItems');
            if (saved) {
                setCustomItems(JSON.parse(saved));
            }
        } catch (e) {
            console.error("Failed to load custom shop items", e);
        }
    }, []);

    // Restore hybrid behavior: specific station items + custom items (User requested NO distance-based items)
    // const regionalItems = getRegionalItems(stationData); // Removed per user request
    const stationSpecificItems = station?.shop || [];
    const stationCustomItems = customItems.filter(i => i.stationId === stationId);

    // Merge without duplicates
    const availableItems = [...stationSpecificItems];

    // Add Custom Items first (priority)
    stationCustomItems.forEach(cItem => {
        if (!availableItems.some(i => i.id === cItem.id)) {
            availableItems.push(cItem);
        }
    });

    // Regional items removed.


    // Calculate all items for Collection/Zukan
    const allItems = React.useMemo(() => {
        const itemsMap = new Map();

        // 1. Hardcoded / Loaded Stations
        const sortedStations = Object.values(STATIONS).sort((a, b) => {
            const indexA = a.sortIndex !== undefined ? a.sortIndex : 9999;
            const indexB = b.sortIndex !== undefined ? b.sortIndex : 9999;
            return indexA - indexB;
        });

        sortedStations.forEach(s => {
            if (s.shop) {
                s.shop.forEach(item => {
                    if (!itemsMap.has(item.id)) {
                        itemsMap.set(item.id, {
                            ...item,
                            id: item.id,
                            originalId: item.id,
                            stationName: s.nameJp
                        });
                    }
                });
            }
        });

        // 2. Custom Items (Global)
        customItems.forEach(item => {
            if (!itemsMap.has(item.id)) {
                // Find station name if possible
                const s = STATIONS[item.stationId];
                itemsMap.set(item.id, {
                    ...item,
                    stationName: s ? s.nameJp : 'Custom'
                });
            }
        });

        return Array.from(itemsMap.values());
    }, [customItems]);

    const totalItems = allItems.length;

    // Filter inventory to only count items that currently exist in the game (SHOP/Collection)
    // This prevents "Ghost items" from removed hardcoded data from skewing the percentage.
    const validInventory = inventory.filter(invItem => allItems.some(shopItem => shopItem.id === invItem.id));
    const uniqueCollected = new Set(validInventory.map(i => i.id)).size;

    const progress = totalItems > 0 ? Math.round((uniqueCollected / totalItems) * 100) : 0;

    const isPurchased = (itemId) => inventory.some(item => item.id === itemId);

    const handleBuy = (item) => {
        if (miles >= item.price && !isPurchased(item.id)) {
            // Inject station name for Collection display
            const itemWithStation = { ...item, stationName: station.nameJp };
            const success = onPurchase(itemWithStation);
            if (success) {
                // Success
            }
        }
    };

    // Debug logging
    React.useEffect(() => {
        console.log("ShopScreen Rendered");
        console.log("Station ID:", stationId);
        console.log("Active Tab:", activeTab);
        console.log("Available Items:", availableItems.length);
        console.log("All Items (Collection):", allItems.length);
    }, [stationId, activeTab, availableItems.length, allItems.length]);

    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center p-4 md:p-8 relative overflow-hidden font-sans pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

            {/* Header */}
            <div className="w-full max-w-5xl flex justify-between items-center z-10 mb-6 border-b border-gray-700 pb-4">
                <button
                    onClick={onBack}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 font-bold"
                >
                    <span>◀</span> 戻る
                </button>
                <div className="flex flex-col items-center">
                    <h1 className="text-2xl md:text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">ショップ</h1>
                    {station && (
                        <span className="text-xs text-gray-400 mt-1 uppercase tracking-wider">現在地: {station.nameJp}</span>
                    )}
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/50 text-yellow-400 px-4 py-2 rounded-lg font-bold font-mono shadow-[0_0_10px_rgba(234,179,8,0.2)]">
                    {miles.toLocaleString()} <span className="text-xs">MILES</span>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6 z-10 bg-black/40 p-1 rounded-full backdrop-blur-md border border-white/20">
                <button
                    onClick={() => setActiveTab('shop')}
                    className={`px-8 py-2 rounded-full font-bold transition-all ${activeTab === 'shop' ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/30' : 'text-gray-300 hover:text-white hover:bg-white/10'} `}
                >
                    ショップ
                </button>
                <button
                    onClick={() => setActiveTab('collection')}
                    className={`px-8 py-2 rounded-full font-bold transition-all ${activeTab === 'collection' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'text-gray-300 hover:text-white hover:bg-white/10'} `}
                >
                    コレクション
                </button>
            </div>

            {/* Collection Progress (Visible on both or just collection? Let's show on top or inside collection) */}
            {activeTab === 'collection' && (
                <div className="w-full max-w-5xl mb-6 z-10">
                    <div className="flex justify-between text-sm mb-1 text-gray-400 font-bold">
                        <span>制覇率</span>
                        <span>{uniqueCollected} <span className="text-xs">({progress}%)</span></span>
                    </div>
                    <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}% ` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                        />
                    </div>
                </div>
            )}

            {/* Content Area */}
            <div className="flex-1 w-full max-w-5xl z-10 overflow-y-auto pb-20 custom-scrollbar">
                {activeTab === 'shop' ? (
                    <div key="shop" className="w-full fade-in">
                        {!stationId ? (
                            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                                <div className="text-6xl mb-4 opacity-50">🚉</div>
                                <p className="text-xl font-bold">駅に到着してからショップを開いてください</p>
                                <p className="text-sm mt-2">現在地情報がありません</p>
                            </div>
                        ) : availableItems.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                                <div className="text-6xl mb-4 opacity-50">🍃</div>
                                <p className="text-xl font-bold">この駅にはお店がありません</p>
                                <p className="text-sm mt-2">主要駅（東京、名古屋、大阪など）に移動してみましょう</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {availableItems.map((item) => {
                                    const purchased = isPurchased(item.id);
                                    const canAfford = miles >= item.price;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`bg-gray-800/80 backdrop-blur border ${purchased ? 'border-green-500/30' : 'border-gray-700'} rounded-xl p-4 flex flex-col relative overflow-hidden group transition-transform hover:scale-[1.02]`}
                                        >
                                            {/* Clean Simple Card */}
                                            <div className="flex justify-between items-center mb-2">
                                                {/* Type removed */}
                                            </div>

                                            <h3 className="text-lg font-bold mb-4 text-white">{item.name}</h3>

                                            <button
                                                onClick={() => !purchased && handleBuy(item)}
                                                disabled={purchased || !canAfford}
                                                className={`w-full py-2 rounded-lg font-bold transition-all text-sm
                                                    ${purchased
                                                        ? 'bg-green-600/20 text-green-400 border border-green-500/50 cursor-default'
                                                        : canAfford
                                                            ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/25'
                                                            : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                                    } `}
                                            >
                                                {purchased ? 'SOLD OUT' : `${item.price.toLocaleString()} MILES`}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ) : (
                    <div key="collection" className="w-full fade-in">
                        <div className="flex flex-col gap-2 pb-20 px-1">
                            {allItems.map((item) => {
                                const purchased = isPurchased(item.id);
                                return (
                                    <div
                                        key={item.id}
                                        className={`w-full flex items-center p-3 rounded-xl border transition-all relative overflow-hidden
                                            ${purchased
                                                ? 'bg-gray-800 border-cyan-500/30 shadow-md'
                                                : 'bg-gray-900/50 border-gray-800 opacity-50'
                                            } `}
                                    >
                                        {purchased ? (
                                            <>
                                                <div className="flex-1 min-w-0 text-left pl-2">
                                                    <div className="text-cyan-300 font-bold text-sm mb-1 truncate">{item.name}</div>
                                                    <div className="text-gray-400 text-xs uppercase">{item.stationName}</div>
                                                </div>
                                                <div className="flex-shrink-0 ml-3">
                                                    <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded-full border border-green-500/30 whitespace-nowrap">
                                                        獲得済
                                                    </span>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="flex-1 text-left pl-2">
                                                    <div className="text-gray-600 text-sm font-bold">???</div>
                                                    <div className="text-gray-700 text-xs">未開放</div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopScreen;
