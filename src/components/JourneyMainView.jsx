import React, { useState, useEffect, useMemo } from 'react';
import AdUnit from './AdUnit';
import { STATIONS, ROUTES } from '../data/trainData';
import { motion } from 'framer-motion';
import { formatDuration } from '../utils/formatting';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Marker Icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map movement
const MapUpdater = ({ position }) => {
    const map = useMap();
    useEffect(() => {
        // Smooth pan
        map.panTo(position, { animate: true, duration: 0.5 });
    }, [position, map]);
    return null;
};

const JourneyMainView = ({ segment, onArrival, onAbort }) => {
    const [timeLeft, setTimeLeft] = useState(() => {
        const d = segment.duration * 60;
        return isNaN(d) ? 60 : d;
    });
    const totalTime = (isNaN(segment.duration) ? 1 : segment.duration) * 60;
    const [isPaused, setIsPaused] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showConfirm, setShowConfirm] = useState(false);

    const fromStation = STATIONS[segment.from];
    const toStation = STATIONS[segment.to];
    const route = ROUTES.find(r => r.id === segment.routeId) || ROUTES.find(r => r.nameJp === segment.nameJp) || ROUTES[0];
    const isShinkansen = route.id.includes('shinkansen');

    // Calculate Path: All stations between From and To
    const pathData = useMemo(() => {
        const allStationIds = route.stations;
        const startIndex = allStationIds.indexOf(segment.from);
        const endIndex = allStationIds.indexOf(segment.to);

        // Slice depends on direction
        let tripStationIds;
        const n = allStationIds.length;
        const isLoop = route.id === 'yamanote_line' || route.id === 'meijo_line' || route.id === 'osaka_loop_line'; // Check ID instead of nameJp for safety

        if (isLoop) {
            // Loop Logic (Shortest Path)
            const diff = Math.abs(endIndex - startIndex);
            const isLinearShorter = diff <= n / 2;

            if (startIndex <= endIndex) {
                // Forward Linear (0 -> 10)
                if (isLinearShorter) {
                    tripStationIds = allStationIds.slice(startIndex, endIndex + 1);
                } else {
                    // Reverse Wrap
                    tripStationIds = [
                        ...allStationIds.slice(0, startIndex + 1).reverse(),
                        ...allStationIds.slice(endIndex, n).reverse()
                    ];
                }
            } else {
                // Reverse Linear (10 -> 0)
                if (isLinearShorter) {
                    tripStationIds = allStationIds.slice(endIndex, startIndex + 1).reverse();
                } else {
                    // Forward Wrap
                    tripStationIds = [
                        ...allStationIds.slice(startIndex, n),
                        ...allStationIds.slice(0, endIndex + 1)
                    ];
                }
            }

        } else {
            // Linear Line Logic (Shinkansen)
            if (startIndex <= endIndex) {
                tripStationIds = allStationIds.slice(startIndex, endIndex + 1);
            } else {
                tripStationIds = allStationIds.slice(endIndex, startIndex + 1).reverse();
            }
        }

        // Build Points Array with Waypoints
        let points = [];
        let tripStations = [];

        for (let i = 0; i < tripStationIds.length; i++) {
            const stationId = tripStationIds[i];
            const station = STATIONS[stationId];
            if (!station) continue; // Safety skip

            tripStations.push(station);

            // Safety check for coordinates
            const lat = Number(station.lat);
            const lng = Number(station.lng);

            if (!isNaN(lat) && !isNaN(lng)) {
                points.push([lat, lng]);
            }

            // Check for waypoints to the NEXT station
            if (i < tripStationIds.length - 1) {
                const nextStationId = tripStationIds[i + 1];
                // Check both directions
                const key = `${stationId}-${nextStationId}`;
                const keyRev = `${nextStationId}-${stationId}`;

                if (route.waypoints && route.waypoints[key]) {
                    points.push(...route.waypoints[key]);
                } else if (route.waypoints && route.waypoints[keyRev]) {
                    // Reverse order if reverse direction
                    points.push(...[...route.waypoints[keyRev]].reverse());
                }
            }
        }

        // If points is empty, use defaults to prevent crash
        if (points.length < 2) {
            points = [[35.6812, 139.7671], [35.6812, 139.7671]]; // Tokyo default
        }

        // Calculate relative cumulative distances for interpolation
        let dists = [0];
        for (let i = 0; i < points.length - 1; i++) {
            const d = Math.sqrt(
                Math.pow(points[i + 1][0] - points[i][0], 2) +
                Math.pow(points[i + 1][1] - points[i][1], 2)
            );
            dists.push(dists[dists.length - 1] + d);
        }
        const totalDist = dists[dists.length - 1];

        return { points, tripStations, dists, totalDist };
    }, [segment]);

    const arrivalTime = new Date(currentTime.getTime() + timeLeft * 1000);
    const timeString = arrivalTime.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });

    // Live Clock Effect (keeps ETA up to date even when paused)
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (isPaused || showConfirm) return; // Pause if confirm is showing

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    // Wrap update in setTimeout to avoid 'cannot update component while rendering' error
                    setTimeout(() => onArrival({
                        routeId: segment.routeId,
                        distance: segment.distance,
                        duration: segment.duration,
                        destinationId: segment.to,
                        elapsedTime: segment.duration // Always award the scheduled ticket duration
                    }), 0);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [onArrival, isPaused, showConfirm]);

    // Interpolate Position along Polyline
    const progress = 1 - (timeLeft / totalTime);
    const currentDist = pathData.totalDist * progress;

    let currentPos = pathData.points[0];
    let currentAngle = 0;

    for (let i = 0; i < pathData.dists.length - 1; i++) {
        if (currentDist >= pathData.dists[i] && currentDist <= pathData.dists[i + 1]) {
            const segmentProgress = (currentDist - pathData.dists[i]) / (pathData.dists[i + 1] - pathData.dists[i]);
            const p1 = pathData.points[i];
            const p2 = pathData.points[i + 1];
            const lat = p1[0] + (p2[0] - p1[0]) * segmentProgress;
            const lng = p1[1] + (p2[1] - p1[1]) * segmentProgress;
            currentPos = [lat, lng];

            const dy = p2[0] - p1[0];
            const dx = p2[1] - p1[1];

            if (dx > 0) {
                currentAngle = 180;
            } else {
                currentAngle = 0;
            }

            break;
        }
    }

    const createIcon = (angle) => {
        // Use scaleX for L/R flip.
        const transform = angle === 180 ? 'scaleX(-1)' : 'none';

        let svgBody;
        if (isShinkansen) {
            // Existing Shinkansen SVG
            svgBody = `
                <path d="M10 40H90C92 40 95 38 95 35V15C95 10 90 5 80 5H40L10 25C5 28 5 35 10 40Z" fill="white" stroke="black" stroke-width="4"/>
                <rect x="35" y="30" width="60" height="5" fill="#0099ff" />
                <rect x="45" y="12" width="12" height="12" rx="2" fill="#cceeff" stroke="black" stroke-width="2"/>
                <rect x="65" y="12" width="12" height="12" rx="2" fill="#cceeff" stroke="black" stroke-width="2"/>
                <rect x="85" y="12" width="5" height="12" rx="2" fill="#cceeff" stroke="black" stroke-width="2"/>
                <path d="M35 12L15 25H35V12Z" fill="#cceeff" stroke="black" stroke-width="2" stroke-linejoin="round"/>
                <path d="M10 40H90C92 40 95 38 95 35V42C95 44 92 46 90 46H15C10 46 5 42 10 40Z" fill="#666" stroke="black" stroke-width="2"/>
             `;
        } else {
            // Generic Train SVG (Boxy)
            // Cute Generic Train (Enoden-ish / Retro)
            svgBody = `
                <!-- Main Body: Rounded Front (Left), Squarer Back (Right) -->
                <path d="M90 42H25C10 42 2 35 2 25C2 15 10 8 25 8H90C94 8 98 11 98 25C98 39 94 42 90 42Z" fill="#ecfccb" stroke="#374151" stroke-width="3"/>
                
                <!-- Top Stripe / Roof -->
                <path d="M25 8H90C95 8 98 11 98 14V11C98 8 95 5 90 5H25C10 5 2 12 2 20V25C2 15 10 8 25 8Z" fill="#059669" />

                <!-- Bottom Stripe -->
                <rect x="5" y="30" width="90" height="7" rx="2" fill="#059669" />
                
                <!-- Front Window (Big & Round) -->
                <rect x="8" y="12" width="20" height="14" rx="5" fill="#60a5fa" stroke="#374151" stroke-width="2"/>
                
                <!-- Side Windows -->
                <rect x="35" y="14" width="16" height="12" rx="3" fill="#bfdbfe" stroke="#374151" stroke-width="2"/>
                <rect x="57" y="14" width="16" height="12" rx="3" fill="#bfdbfe" stroke="#374151" stroke-width="2"/>
                <rect x="79" y="14" width="14" height="12" rx="3" fill="#bfdbfe" stroke="#374151" stroke-width="2"/>
                
                <!-- Headlight (Front/Left) -->
                <circle cx="5" cy="36" r="4" fill="#fbbf24" stroke="#374151" stroke-width="1" />
                
                <!-- Taillight (Back/Right) -->
                <circle cx="95" cy="36" r="2.5" fill="#ef4444" stroke="#374151" stroke-width="0.5" />
             `;
        }

        const svgIconHtml = `
      <div style="width: 80px; height: 40px; transform: ${transform}; transform-origin: center center; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));">
        <svg width="100%" height="100%" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${svgBody}
        </svg>
      </div>
    `;
        return new L.DivIcon({
            html: svgIconHtml,
            className: 'train-icon-svg',
            iconSize: [80, 40],
            iconAnchor: [40, 36],
        });
    };

    const trainIcon = useMemo(() => createIcon(currentAngle), [currentAngle]);


    return (
        <div className="h-screen w-full bg-[#f2f2f7] flex flex-col relative overflow-hidden font-sans">

            {/* 1. Leaflet Map Background */}
            <div className="absolute inset-0 z-0">
                <MapContainer
                    center={currentPos}
                    zoom={13}
                    scrollWheelZoom={true}
                    zoomControl={false} // Disable default top-left control
                    className="w-full h-full"
                    style={{ backgroundColor: '#e5e5f7' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    />

                    <Polyline positions={pathData.points} color="#3b82f6" weight={5} opacity={0.6} dashArray="10, 10" />

                    <Marker position={currentPos} icon={trainIcon} zIndexOffset={1000} />

                    <MapUpdater position={currentPos} />
                </MapContainer>
            </div>

            {/* 2. Apple Maps UI Overlay */}
            <div className="absolute top-4 left-4 right-4 z-10 pointer-events-none">
                <div className="bg-[#2c2c2e]/90 text-white p-4 rounded-xl shadow-lg backdrop-blur flex items-center gap-4 max-w-md mx-auto pointer-events-auto">
                    <div className="text-3xl">↱</div>
                    <div className="flex-1">
                        <div className="text-xs text-gray-400 font-medium">方面</div>
                        <div className="text-2xl font-bold">{toStation.nameJp}</div>
                    </div>
                </div>
            </div>

            {/* Confirmation Modal */}
            {showConfirm && (
                <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center"
                    >
                        <h2 className="text-xl font-bold text-gray-900 mb-2">運行を終了しますか？</h2>
                        <p className="text-sm text-gray-500 mb-6">
                            ここで終了すると、マイルは付与されず、現在地も更新されません。<br />
                            本当によろしいですか？
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200"
                            >
                                キャンセル
                            </button>
                            <button
                                onClick={onAbort}
                                className="bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-600"
                            >
                                終了する
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Bottom Sheet */}
            <div className="absolute bottom-8 left-4 right-4 z-20 flex justify-center">
                <div className="bg-white/90 backdrop-blur-xl w-full max-w-lg rounded-2xl shadow-2xl p-4 flex flex-col gap-4">
                    <div className="flex justify-between items-end border-b pb-4">
                        <div>
                            <div className="text-3xl font-bold text-green-600">
                                {timeLeft < 60 ? `${timeLeft}秒` : formatDuration(Math.ceil(timeLeft / 60))}
                            </div>
                            <div className="text-xs text-gray-500 font-bold">
                                {segment.nameJp}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-400 font-bold">到着予定</div>
                            <div className="text-xl font-bold text-gray-800">{timeString}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs text-gray-400 font-bold">距離</div>
                            <div className="text-xl font-bold text-gray-800">
                                {segment.distance ? segment.distance.toFixed(1) : (pathData.totalDist * 100).toFixed(1)} km
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-between items-center">
                        <button
                            onClick={() => setShowConfirm(true)}
                            className="text-red-500 font-bold bg-gray-100 px-6 py-3 rounded-xl hover:bg-gray-200"
                        >
                            終了
                        </button>

                        <button
                            onClick={() => {
                                setIsPaused(!isPaused);
                            }}
                            className="text-blue-500 font-bold bg-gray-100 px-6 py-3 rounded-xl hover:bg-gray-200 whitespace-nowrap"
                        >
                            {isPaused ? '再開' : '一時停止'}
                        </button>

                    </div>
                </div>
            </div>

        </div>
    );
};

export default JourneyMainView;
