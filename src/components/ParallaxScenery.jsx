import React from 'react';

const ParallaxScenery = ({ sceneryType, speed = 'fast' }) => {
    // Speed multiplier for CSS animation duration
    const getDuration = (layerFactor) => {
        const base = speed === 'fast' ? 5 : speed === 'slow' ? 15 : 0;
        if (base === 0) return '0s';
        return `${base * layerFactor}s`;
    };

    const isCity = sceneryType === 'city' || sceneryType === 'city_nature';
    const isNature = sceneryType === 'nature' || sceneryType === 'city_nature';

    return (
        <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-blue-900 to-black z-0">
            {/* Sky / Moon */}
            <div className="absolute top-10 right-20 w-16 h-16 rounded-full bg-yellow-100 blur-[2px] opacity-80 shadow-[0_0_20px_rgba(255,255,200,0.5)]"></div>

            {/* Far Background (Mountains / Skyline) - Slowest */}
            <div
                className="absolute bottom-20 left-0 h-64 w-[200%] flex opacity-60"
                style={{ animation: `scroll ${getDuration(12)} linear infinite` }}
            >
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="w-1/4 h-full relative">
                        {isNature && (
                            <svg className="absolute bottom-0 left-0 w-full h-full text-slate-800" viewBox="0 0 100 50" preserveAspectRatio="none">
                                <path d="M0,50 L20,20 L40,45 L60,10 L80,30 L100,50 Z" fill="currentColor" />
                            </svg>
                        )}
                        {isCity && (
                            <div className="absolute bottom-0 left-0 w-full flex items-end justify-around px-2">
                                <div className="w-12 h-24 bg-slate-800"></div>
                                <div className="w-16 h-40 bg-slate-800 mx-4"></div>
                                <div className="w-10 h-16 bg-slate-800"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Mid Background (Buildings / Trees) - Medium */}
            <div
                className="absolute bottom-0 left-0 h-48 w-[200%] flex opacity-80"
                style={{ animation: `scroll ${getDuration(4)} linear infinite` }}
            >
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="w-[10%] h-full relative border-b border-gray-600">
                        {isCity ? (
                            <div className="absolute bottom-0 left-2 w-16 h-32 bg-slate-900 flex flex-col justify-end p-1 gap-1">
                                <div className="w-full h-full grid grid-cols-2 gap-1">
                                    {Math.random() > 0.5 && <div className="bg-yellow-500/20 w-full h-2"></div>}
                                    {Math.random() > 0.5 && <div className="bg-yellow-500/20 w-full h-2"></div>}
                                </div>
                            </div>
                        ) : (
                            <div className="absolute bottom-0 left-4 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[60px] border-b-green-900"></div>
                        )}
                    </div>
                ))}
            </div>

            {/* Near Foreground (Poles / Fences) - Fastest */}
            <div
                className="absolute bottom-0 left-0 h-full w-[200%] flex"
                style={{ animation: `scroll ${getDuration(0.8)} linear infinite` }}
            >
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="w-[5%] h-full relative">
                        {/* Electric Pole */}
                        {i % 3 === 0 && (
                            <div className="absolute top-0 bottom-0 left-0 w-2 bg-gray-800">
                                <div className="absolute top-20 left-0 w-16 h-2 bg-gray-800 transform -rotate-12 origin-left"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Train Window Frame Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10">
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-gray-900 to-transparent opacity-90"></div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gray-900">
                    <div className="w-full h-8 bg-[#111] border-t border-gray-700"></div>
                    {/* Small table or ledge */}
                </div>
            </div>
        </div>
    );
};

export default ParallaxScenery;
