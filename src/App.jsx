import { useState, useEffect } from 'react'
import TicketMachine from './components/TicketMachine'
import JourneyMainView from './components/JourneyMainView'
import ArrivalScreen from './components/ArrivalScreen'
import TitleScreen from './components/TitleScreen'
import ShopScreen from './components/ShopScreen'
import { STATIONS, ROUTES } from './data/trainData'

function App() {
  const [currentTrip, setCurrentTrip] = useState(null); // { segment, ... }
  const [arrivedStation, setArrivedStation] = useState(null);
  const [selectedLine, setSelectedLine] = useState(null); // 'shop' is also a valid value now
  // Cancelled State
  const [isCancelled, setIsCancelled] = useState(false);

  // Miles State
  const [miles, setMiles] = useState(() => {
    return parseInt(localStorage.getItem('userMiles') || '0', 10);
  });
  const [lastEarnedMiles, setLastEarnedMiles] = useState(0);
  const [lastDuration, setLastDuration] = useState(0);

  useEffect(() => {
    localStorage.setItem('userMiles', miles.toString());
  }, [miles]);

  const handleTicketPurchase = (segment) => {
    setCurrentTrip(segment);
    setArrivedStation(null);
  };

  const handleArrival = () => {
    // 1. Basic Validation
    const stationId = currentTrip?.to;
    const fromId = currentTrip?.from;

    setLastDuration(currentTrip?.duration || 0);

    if (!stationId) {
      console.error("Missing station ID", currentTrip);
      setCurrentTrip(null);
      return;
    }

    let earned = 0;

    // 2. Calculation (Wrapped in try-catch to prevent crash)
    try {
      let effectiveFromId = fromId;
      if (!effectiveFromId) {
        effectiveFromId = localStorage.getItem('lastStationId');
      }

      const fromStation = STATIONS[effectiveFromId];
      const toStation = STATIONS[stationId];

      let dist = 1.0; // Default fallback dist

      if (fromStation && toStation) {
        dist = Math.abs(toStation.km - fromStation.km);

        // Loop/Special handling
        // Loop/Special handling based on Line Name
        if (currentTrip.nameJp === '烏丸線') {
          let kStart = fromStation.km;
          let kEnd = toStation.km;
          // Override transfer station (Kyoto) for subway scale
          if (effectiveFromId === 'kyoto') kStart = 10.3;
          if (stationId === 'kyoto') kEnd = 10.3;
          dist = Math.abs(kEnd - kStart);
        } else if (currentTrip.nameJp === '桜通線') {
          let kStart = fromStation.km;
          let kEnd = toStation.km;
          // Override transfer station (Nagoya) for subway scale (Between Taiko-dori 0.0 and Kokusai Center 1.6)
          if (effectiveFromId === 'nagoya') kStart = 0.9;
          if (stationId === 'nagoya') kEnd = 0.9;
          dist = Math.abs(kEnd - kStart);
        } else if (currentTrip.nameJp === '名城線') {
          let kStart = fromStation.km;
          let kEnd = toStation.km;
          // Override shared stations
          // Hisaya-odori
          if (effectiveFromId === 'hisaya_odori') kStart = 3.7;
          if (stationId === 'hisaya_odori') kEnd = 3.7;
          // Aratamabashi
          if (effectiveFromId === 'aratamabashi') kStart = 20.4;
          if (stationId === 'aratamabashi') kEnd = 20.4;
          dist = Math.abs(kEnd - kStart);

          // Loop logic
          if (dist > 13.2) {
            dist = 26.4 - dist;
          }
        } else if (currentTrip.nameJp === '東北新幹線') {
          let kStart = fromStation.km;
          let kEnd = toStation.km;
          // Override Ueno (Yamanote 31.0 -> Tohoku 3.6)
          if (effectiveFromId === 'ueno') kStart = 3.6;
          if (stationId === 'ueno') kEnd = 3.6;
          dist = Math.abs(kEnd - kStart);
        } else if (currentTrip.nameJp === '山手線' && dist > 17) {
          dist = 34.5 - dist;
        }
      }

      if (isNaN(dist) || dist <= 0) dist = 1.0;
      earned = Math.floor(dist * 10);
    } catch (e) {
      console.error("Dist Calc Error", e);
      earned = 10; // Fallback miles
    }

    // 3. State Updates (Guaranteed to run)
    setMiles(prev => prev + earned);
    setLastEarnedMiles(earned);

    // Save last station to resume next time
    localStorage.setItem('lastStationId', stationId);

    setArrivedStation(STATIONS[stationId]);
    setCurrentTrip(null);
  };

  const handleContinue = () => {
    setArrivedStation(null);
    setSelectedLine(null); // Return to Title Screen
  };

  const handleLineSelect = (lineId) => {
    setSelectedLine(lineId);
  };

  const handleAbort = () => {
    // Abort without saving location or miles
    setCurrentTrip(null);
    setArrivedStation(null); // Just in case
    setIsCancelled(true);
  };

  const handleCloseCancelled = () => {
    setIsCancelled(false);
    setSelectedLine(null); // Return to Title
  };

  return (
    <div className="min-h-screen bg-rail-dark text-rail-light font-sans overflow-x-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

      {/* Cancelled Overlay */}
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
        />
      ) : selectedLine === 'shop' ? (
        <ShopScreen miles={miles} onBack={() => setSelectedLine(null)} />
      ) : selectedLine ? (
        <TicketMachine
          onTicketPurchase={handleTicketPurchase}
          selectedRouteId={selectedLine}
          onBack={() => setSelectedLine(null)}
        />
      ) : (
        <TitleScreen
          onSelectLine={handleLineSelect}
          totalMiles={miles}
          onOpenShop={() => setSelectedLine('shop')}
        />
      )}
    </div>
  )
}

export default App
