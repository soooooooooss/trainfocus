import React, { useState, useEffect } from 'react';
import ParallaxScenery from './ParallaxScenery';
import RouteMap from './RouteMap';
import AdUnit from './AdUnit';
import { STATIONS } from '../data/trainData';

const TrainWindow = ({ segment, onArrival }) => {
    const [timeLeft, setTimeLeft] = useState(segment.duration * 60); // seconds
    const totalTime = segment.duration * 60;

    const fromStation = STATIONS[segment.from];
    const toStation = STATIONS[segment.to];

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    onArrival();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [onArrival]);

    const progress = 1 - (timeLeft / totalTime);

    return (
        <div className="relative w-full h-screen overflow-hidden flex flex-col">
            {/* Background Layer */}
            <ParallaxScenery sceneryType={segment.scenery} />

            {/* Nakazuri Ads Layer (Simulating hanging from ceiling) */}
            <div className="absolute top-0 left-0 w-full h-32 z-10 pointer-events-none flex justify-around items-start pt-2 overflow-hidden">
                {/* Ad 1 (Left) */}
                <div className="transform -rotate-2 origin-top animate-[shake_3s_infinite_ease-in-out] pointer-events-auto cursor-pointer">
                    <AdUnit type="nakazuri" />
                </div>
                {/* Ad 2 (Right) */}
                <div className="transform rotate-1 origin-top animate-[shake_4s_infinite_ease-in-out] pointer-events-auto cursor-pointer delay-75">
                    <AdUnit type="nakazuri" />
                </div>
            </div>

            {/* UI Overlay */}
            <div className="relative z-20 flex-1 flex flex-col justify-between p-8">
                {/* Top Header */}
                <div className="flex justify-between items-start text-white drop-shadow-md">
                    <div>
                        <h2 className="text-3xl font-bold tracking-widest">{segment.nameJp || 'RAPID EXPRESS'}</h2>
                        <div className="text-sm opacity-80">Car No. 4 | Seat 12-A</div>
                    </div>
                    <div className="text-right">
                        <div className="text-4xl font-mono font-bold">
                            {Math.floor(timeLeft / 60)}:<span className="text-2xl">{String(timeLeft % 60).padStart(2, '0')}</span>
                        </div>
                        <div className="text-xs uppercase tracking-widest">Time to Arrival</div>
                    </div>
                </div>

                {/* Center - Empty for focus */}
                <div className="flex-1 flex items-center justify-center pointer-events-none">
                </div>

                {/* Bottom Panel - Map */}
                <div className="mb-12">
                    <RouteMap
                        fromStation={fromStation}
                        toStation={toStation}
                        progress={progress}
                    />
                </div>
            </div>
        </div>
    );
};

export default TrainWindow;
