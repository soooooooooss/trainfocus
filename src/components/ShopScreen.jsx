import React from 'react';
import { motion } from 'framer-motion';

const ShopScreen = ({ miles, onBack }) => {
    return (
        <div className="min-h-screen bg-[#222] text-white flex flex-col items-center p-8 relative overflow-hidden font-sans">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

            {/* Header */}
            <div className="w-full max-w-4xl flex justify-between items-center z-10 mb-8 border-b border-gray-600 pb-4">
                <button
                    onClick={onBack}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                    <span>◀</span> 戻る
                </button>
                <h1 className="text-3xl font-bold tracking-widest">RAIL SHOP</h1>
                <div className="bg-yellow-500 text-black px-4 py-1 rounded-full font-bold font-mono">
                    {miles.toLocaleString()} miles
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-4xl z-10 text-center space-y-8">

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white/5 p-16 rounded-2xl border-2 border-dashed border-gray-600 backdrop-blur-sm"
                >
                    <div className="text-6xl mb-6">🚧</div>
                    <h2 className="text-4xl font-black mb-4 text-[#00ac6b]">COMING SOON</h2>
                    <p className="text-gray-400 text-lg">
                        獲得したマイルでアイテムを交換できる機能を準備中です。<br />
                        お楽しみに！
                    </p>
                </motion.div>

                {/* Teaser Items (Blurred/Locked) */}
                <div className="grid grid-cols-3 gap-4 w-full opacity-50 pointer-events-none grayscale">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-gray-800 p-4 rounded-lg h-32 flex items-center justify-center border border-gray-700">
                            <span className="text-4xl">?</span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ShopScreen;
