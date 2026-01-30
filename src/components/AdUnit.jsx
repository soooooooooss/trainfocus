import React from 'react';

const AdUnit = ({ type = 'banner', className = '' }) => {
    // Mock Ad Content based on type
    const getAdStyle = () => {
        switch (type) {
            case 'nakazuri':
                return 'w-64 h-24 bg-white/90 text-black shadow-lg transform rotate-1 origin-top hover:rotate-0 transition-transform duration-500';
            case 'poster':
                return 'w-full h-64 bg-white border-4 border-gray-300 shadow-inner';
            case 'banner':
            default:
                return 'w-full h-24 bg-gray-200';
        }
    };

    return (
        <div className={`relative overflow-hidden flex items-center justify-center ${getAdStyle()} ${className}`}>
            {/* Ad Label */}
            <div className="absolute top-0 right-0 bg-gray-200 text-[8px] px-1 text-gray-500">AD</div>

            {/* Placeholder Content */}
            <div className="text-center p-2">
                <div className="font-bold text-sm text-blue-600 mb-1">
                    {type === 'nakazuri' ? '春の京都キャンペーン' : 'プレミアムコーヒー'}
                </div>
                <div className="text-xs text-gray-600 leading-tight">
                    {type === 'nakazuri' ? '今なら往復切符が30%OFF。古都の風を感じよう。' : '集中したいあなたへ。至高の一杯を。'}
                </div>
                <button className="mt-2 text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded">
                    詳細を見る
                </button>
            </div>

            {/* Decorative 'Hanging' elements for Nakazuri */}
            {type === 'nakazuri' && (
                <>
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-4 bg-gray-400 rounded-full"></div>
                    {/* Paper curl effect */}
                    <div className="absolute bottom-0 right-0 w-4 h-4 bg-gradient-to-tl from-black/10 to-transparent"></div>
                </>
            )}
        </div>
    );
};

export default AdUnit;
