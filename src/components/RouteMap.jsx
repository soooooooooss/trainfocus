import React from 'react';
import { motion } from 'framer-motion';

const RouteMap = ({ fromStation, toStation, progress }) => {
    // progress: 0 to 1

    return (
        <div className="bg-white/90 text-black p-4 rounded-xl shadow-lg w-full max-w-2xl mx-auto backdrop-blur">
            <div className="flex justify-between items-center mb-2">
                <div className="font-bold text-lg">{fromStation.nameJp}</div>
                <div className="text-xs text-gray-500 font-mono tracking-widest">CURRENT LOCATION</div>
                <div className="font-bold text-lg">{toStation.nameJp}</div>
            </div>

            {/* Line Graphic */}
            <div className="relative h-4 bg-gray-200 rounded-full mt-2">
                {/* Progress Fill */}
                <motion.div
                    className="absolute top-0 left-0 h-full bg-rail-accent rounded-full"
                    style={{ width: `${progress * 100}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ type: 'tween', ease: 'linear' }}
                />

                {/* Train Icon Indicator */}
                <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 rounded-full border-2 border-white shadow-md flex items-center justify-center z-10"
                    style={{ left: `${progress * 100}%`, x: '-50%' }}
                >
                    <span className="text-[10px] text-white">🚄</span>
                </motion.div>

                {/* Stations Dots */}
                <div className="absolute top-1/2 -translate-y-1/2 left-0 w-3 h-3 bg-black rounded-full"></div>
                <div className="absolute top-1/2 -translate-y-1/2 right-0 w-3 h-3 bg-red-600 rounded-full ring-4 ring-red-200"></div>
            </div>

            <div className="flex justify-between mt-1 text-xs text-gray-500 font-mono">
                <div>{fromStation.name}</div>
                <div>Next Stop: {progress > 0.9 ? 'Arriving Soon' : toStation.name}</div>
                <div>{toStation.name}</div>
            </div>
        </div>
    );
};

export default RouteMap;
