import { useState, useEffect } from 'react'
import TicketMachine from './components/TicketMachine'
import JourneyMainView from './components/JourneyMainView'
import ArrivalScreen from './components/ArrivalScreen'
import TitleScreen from './components/TitleScreen'
import ShopScreen from './components/ShopScreen'
import AboutScreen from './components/AboutScreen'
import StatsScreen from './components/StatsScreen'
import { STATIONS, ROUTES } from './data/trainData'
import { useInventory } from './hooks/useInventory'

function App() {
  const [currentTrip, setCurrentTrip] = useState(null);
  const [arrivedStation, setArrivedStation] = useState(null);
  const [selectedLine, setSelectedLine] = useState(null);
  const [shopTab, setShopTab] = useState('shop');
  const [isCancelled, setIsCancelled] = useState(false);

  // Persistence States
  const [miles, setMiles] = useState(() => parseInt(localStorage.getItem('userMiles') || '0', 10));
  const [visitedStations, setVisitedStations] = useState(() => {
    try { return JSON.parse(localStorage.getItem('visitedStations') || '[]'); } catch { return []; }
  });
  const [tripHistory, setTripHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tripHistory') || '[]'); } catch { return []; }
  });
  const [currentStationId, setCurrentStationId] = useState(() => localStorage.getItem('currentStationId') || 'tokyo');

  // Temporary states for ArrivalScreen
  const [lastEarnedMiles, setLastEarnedMiles] = useState(0);
  const [lastDuration, setLastDuration] = useState(0);
  const [lastRouteId, setLastRouteId] = useState(null);
  const [lastDistance, setLastDistance] = useState(0);

  // Inventory Hook
  const { inventory, addToInventory } = useInventory();

  // Effects
  useEffect(() => { localStorage.setItem('userMiles', miles.toString()); }, [miles]);
  useEffect(() => { localStorage.setItem('visitedStations', JSON.stringify(visitedStations)); }, [visitedStations]);
  useEffect(() => { localStorage.setItem('tripHistory', JSON.stringify(tripHistory)); }, [tripHistory]);
  useEffect(() => { localStorage.setItem('currentStationId', currentStationId); }, [currentStationId]);

  // Handlers
  const handleLineSelect = (lineId) => {
    setSelectedLine(lineId);
  };

  const handleTicketPurchase = (ticketData) => {
    // ticketData: { routeId, destinationId, ... }
    setCurrentTrip({
      ...ticketData,
      startStationId: currentStationId,
      startTime: Date.now()
    });
    setSelectedLine(null);
  };

  const handleArrival = (result) => {
    // result: { routeId, distance, duration, destinationId }
    const earned = Math.floor(result.distance * 10); // 1km = 10 miles (地図上の距離と対応)
    // 獲得マイルを距離に合わせた分かりやすい数値に変更。
    // ショップのアイテム価格などは必要に応じて調整する可能性があります。

    setMiles(prev => prev + earned);
    setLastEarnedMiles(earned);
    setLastDuration(result.elapsedTime !== undefined ? result.elapsedTime : result.duration);
    setLastRouteId(result.routeId);
    setLastDistance(result.distance);

    setArrivedStation(STATIONS[result.destinationId]);
    setCurrentStationId(result.destinationId);

    setVisitedStations(prev => {
      const newSet = new Set(prev);
      newSet.add(result.destinationId);
      return Array.from(newSet);
    });

    const newTripRecord = {
      id: Date.now(),
      date: new Date().toISOString(),
      routeId: result.routeId,
      from: currentStationId,
      to: result.destinationId,
      duration: result.elapsedTime !== undefined ? result.elapsedTime : result.duration,
      distance: result.distance,
      earnedMiles: earned
    };
    setTripHistory(prev => [...prev, newTripRecord]);

    setCurrentTrip(null);
  };

  const handleAbort = () => {
    setIsCancelled(true);
    setCurrentTrip(null);
  };

  const handleContinue = () => {
    setArrivedStation(null);
  };

  const handleCloseCancelled = () => {
    setIsCancelled(false);
  };

  const handlePurchase = (item) => {
    if (miles >= item.price) {
      setMiles(prev => prev - item.price);
      addToInventory(item);
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-rail-dark text-rail-light font-sans overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

      {isCancelled ? (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center animate-in fade-in zoom-in duration-300">
          <div className="text-6xl mb-6">👋</div>
          <h2 className="text-3xl font-bold mb-4 text-white">ご乗車ありがとうございました</h2>
          <p className="text-gray-400 mb-8 text-lg">またのご乗車をお待ちしております。</p>
          <button
            onClick={handleCloseCancelled}
            className="bg-blue-600 text-white font-bold py-3 px-10 rounded-full hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/50"
          >
            タイトルへ戻る
          </button>
        </div>
      ) : currentTrip ? (
        <JourneyMainView segment={currentTrip} onArrival={handleArrival} onAbort={handleAbort} />
      ) : arrivedStation ? (
        <ArrivalScreen
          station={arrivedStation}
          onContinue={handleContinue}
          earnedMiles={lastEarnedMiles}
          totalMiles={miles}
          elapsedTime={lastDuration}
          routeId={lastRouteId}
          distance={lastDistance}
        />
      ) : selectedLine === 'shop' ? (
        <ShopScreen
          miles={miles}
          onBack={() => setSelectedLine(null)}
          inventory={inventory}
          onPurchase={handlePurchase}
          stationId={currentStationId}
          initialTab={shopTab}
        />
      ) : selectedLine === 'about' ? (
        <AboutScreen onBack={() => setSelectedLine(null)} />
      ) : selectedLine === 'stats' ? (
        <StatsScreen onBack={() => setSelectedLine(null)} tripHistory={tripHistory} currentStationId={currentStationId} totalMiles={miles} visitedStations={visitedStations} />
      ) : selectedLine ? (
        <TicketMachine
          onTicketPurchase={handleTicketPurchase}
          selectedRouteId={selectedLine}
          onBack={() => setSelectedLine(null)}
          currentStationId={currentStationId}
        />
      ) : (
        <TitleScreen
          onSelectLine={handleLineSelect}
          totalMiles={miles}
          onOpenShop={() => { setSelectedLine('shop'); setShopTab('shop'); }}
          onOpenCollection={() => { setSelectedLine('shop'); setShopTab('collection'); }}
          onOpenAbout={() => setSelectedLine('about')}
          onOpenStats={() => setSelectedLine('stats')}
          inventory={inventory}
          visitedStations={visitedStations}
          onStationChange={setCurrentStationId}
          currentStationId={currentStationId}
        />
      )}
    </div>
  )
}

export default App
