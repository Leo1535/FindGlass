import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Navigation, MapPin, User, Activity, BellRing } from 'lucide-react';
import { TrackableTag } from '../types';

interface MapMockProps {
  selectedTag: TrackableTag;
  isVibrating: boolean;
  onToggleVibration: () => void;
}

export default function MapMock({ selectedTag, isVibrating, onToggleVibration }: MapMockProps) {
  const [pulseCount, setPulseCount] = useState<number[]>([]);
  const [rotation, setRotation] = useState(0);

  // Animate map user indicator rotation slightly to simulate device compass movement
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + (Math.random() - 0.5) * 8) % 360);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  // Generate visual waves when tracking collar is active
  useEffect(() => {
    if (isVibrating) {
      const interval = setInterval(() => {
        setPulseCount((prev) => [...prev.slice(-4), Date.now()]);
      }, 800);
      return () => clearInterval(interval);
    } else {
      setPulseCount([]);
    }
  }, [isVibrating]);

  // Determine angle from user (fixed at center 180, 220) to tag pin (fixed at 120, 110)
  // Let's make it look authentic
  const userX = 175;
  const userY = 240;
  
  // Calculate slightly different positions based on tag id to make it feel super real
  const getTagCoords = (id: string) => {
    switch (id) {
      case 'tag-1': return { x: 100, y: 110, desc: 'Sala de Estar' };
      case 'tag-2': return { x: 260, y: 130, desc: 'Corredor / Cozinha' };
      case 'tag-3': return { x: 80, y: 310, desc: 'Quarto Principal' };
      case 'tag-4': return { x: 280, y: 290, desc: 'Último local: Garagem' };
      default: return { x: 190, y: 90, desc: 'Área próxima' };
    }
  };

  const tagPos = getTagCoords(selectedTag.id);

  return (
    <div className="relative w-full aspect-[4/3] bg-emerald-50 rounded-2xl border-4 border-slate-905 overflow-hidden shadow-inner select-none">
      {/* Grid Pattern and Streets representing high contrast mapping */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(16, 185, 129, 0.08)" strokeWidth="1" />
          </pattern>
        </defs>
        
        {/* Background Grid */}
        <rect width="100%" height="100%" fill="url(#mapGrid)" />

        {/* Dynamic Abstract Map Features */}
        {/* Big park green zone */}
        <path d="M -10,120 Q 80,90 120,0 L -10,0 Z" fill="#d1fae5" className="opacity-70" />
        <text x="25" y="35" className="fill-emerald-700/60 font-sans font-bold text-[10px] uppercase tracking-wider">Parque Local</text>

        {/* Water body / River */}
        <path d="M -10,320 Q 140,290 220,400 L -10,400 Z" fill="#e0f2fe" />
        <path d="M -10,320 Q 140,290 220,400" fill="none" stroke="#bae6fd" strokeWidth="12" />
        <text x="30" y="360" className="fill-sky-700/50 font-sans font-medium text-[9px] uppercase tracking-widest italic" transform="rotate(-5 30 360)">Rio Pinheiros</text>

        {/* Streets & Roads - Bold High Contrast for Visibility */}
        {/* Street 1 */}
        <line x1="0" y1="180" x2="400" y2="180" stroke="#f1f5f9" strokeWidth="24" strokeLinecap="round" />
        <line x1="0" y1="180" x2="400" y2="180" stroke="#cbd5e1" strokeWidth="20" strokeLinecap="round" />
        <line x1="0" y1="180" x2="400" y2="180" stroke="#f8fafc" strokeDasharray="6,4" strokeWidth="1" />
        
        {/* Street 2 */}
        <line x1="150" y1="0" x2="150" y2="400" stroke="#f1f5f9" strokeWidth="24" strokeLinecap="round" />
        <line x1="150" y1="0" x2="150" y2="400" stroke="#cbd5e1" strokeWidth="20" strokeLinecap="round" />
        <line x1="150" y1="0" x2="150" y2="400" stroke="#f8fafc" strokeDasharray="6,4" strokeWidth="1" />

        {/* Diagonal lane */}
        <line x1="0" y1="60" x2="400" y2="340" stroke="#f1f5f9" strokeWidth="16" strokeLinecap="round" />
        <line x1="0" y1="60" x2="400" y2="340" stroke="#cbd5e1" strokeWidth="12" strokeLinecap="round" />

        {/* Street Labels with high typography contrast */}
        <text x="8" y="184" className="fill-slate-600 font-sans font-bold text-[9px] uppercase tracking-wide">Av. Principal</text>
        <text x="156" y="380" className="fill-slate-600 font-sans font-bold text-[9px] uppercase tracking-wide rotate-90 origin-left" style={{ transformOrigin: '156px 380px' }}>Rua de Acesso</text>

        {/* Vibrating radar line connecting user to tag when collar is active */}
        {isVibrating && (
          <motion.line
            x1={userX}
            y1={userY}
            x2={tagPos.x}
            y2={tagPos.y}
            stroke="#f59e0b"
            strokeWidth="3"
            strokeDasharray="8,5"
            className="opacity-90"
            animate={{ strokeDashoffset: [-20, 0] }}
            transition={{ ease: "linear", duration: 1, repeat: Infinity }}
          />
        )}
      </svg>

      {/* Map Decorative Compass overlay */}
      <div className="absolute top-3 right-3 bg-slate-900/90 text-white p-1.5 rounded-full flex items-center justify-center border-2 border-white shadow-md">
        <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
      </div>

      {/* Tag Last Seen Context Helper */}
      <div className="absolute top-3 left-3 bg-slate-900/95 text-white py-1 px-3.5 rounded-lg border border-emerald-550 flex items-center gap-1.5 shadow-md">
        <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
        <span className="text-[11px] font-bold font-mono text-emerald-300">{tagPos.desc}</span>
      </div>

      {/* Simulated collar vibration waves broadcasting from user coordinates to Tag */}
      {isVibrating && pulseCount.map((timestamp) => {
        // Calculate dynamic radius and position of expanding shockwaves
        return (
          <motion.div
            key={timestamp}
            className="absolute bg-amber-400/20 rounded-full border border-amber-500 pointer-events-none"
            style={{
              left: tagPos.x,
              top: tagPos.y,
              width: 20,
              height: 20,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 1, opacity: 0.9 }}
            animate={{ scale: 6, opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
        );
      })}

      {/* User Core Location Marker */}
      <div 
        className="absolute transition-all duration-700"
        style={{ left: userX, top: userY, transform: 'translate(-50%, -50%)' }}
      >
        <div className="relative flex items-center justify-center">
          <span className="absolute inline-flex h-9 w-9 rounded-full bg-blue-400 opacity-30 animate-ping"></span>
          <div className="relative w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg text-white">
            <User className="w-4.5 h-4.5" />
          </div>
          {/* Compass direction arrow */}
          <motion.div 
            className="absolute -top-3 text-blue-500"
            style={{ transform: `rotate(${rotation}deg)`, transformOrigin: 'center 20px' }}
          >
            <Navigation className="w-4.5 h-4.5 fill-current" />
          </motion.div>
        </div>
      </div>

      {/* Target Tag Marker (The physically searchable key/glasses) */}
      <motion.div 
        className="absolute cursor-pointer"
        style={{ left: tagPos.x, top: tagPos.y, transform: 'translate(-50%, -50%)' }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative flex flex-col items-center">
          <AnimatePresence>
            {isVibrating && (
              <motion.div 
                className="absolute -top-12 bg-amber-600 text-amber-50 font-bold text-xs py-1 px-2.5 rounded-lg shadow-xl border-2 border-amber-305 flex items-center gap-1.5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <BellRing className="w-3.5 h-3.5 animate-bounce text-amber-300" />
                <span>Rastreando...</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative flex items-center justify-center">
            {/* Pulsing ring if tag is connected nearby */}
            {selectedTag.isConnected && (
              <span className={`absolute inline-flex h-11 w-11 rounded-full ${isVibrating ? 'bg-amber-400 opacity-60 animate-ping' : 'bg-emerald-400 opacity-20 animate-ping'}`}></span>
            )}
            
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-3 border-white shadow-2xl ${
              !selectedTag.isConnected 
                ? 'bg-slate-500' 
                : isVibrating 
                  ? 'bg-amber-500 animate-bounce' 
                  : 'bg-emerald-600'
            } text-white`}>
              <MapPin className="w-6 h-6" />
            </div>
          </div>
          <span className="mt-1 bg-slate-900/90 text-white font-bold text-[11px] px-2 py-0.5 rounded-full shadow border border-slate-700 whitespace-nowrap">
            {selectedTag.name}
          </span>
        </div>
      </motion.div>

      {/* Warning/Status Banner if BLE Disconnected */}
      {!selectedTag.isConnected && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
          <div className="w-14 h-14 bg-rose-950 border border-rose-800 rounded-full flex items-center justify-center text-rose-400 mb-3 animate-pulse">
            <Compass className="w-7 h-7" />
          </div>
          <h4 className="text-white text-lg font-bold">Rastreador fora de alcance</h4>
          <p className="text-slate-300 text-sm max-w-[240px] mt-1">
            Reaproximando-se do último local conhecido para restabelecer a comunicação.
          </p>
          <span className="mt-3 bg-rose-600 text-rose-50 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            Último Sinal: {selectedTag.lastSeenAddress}
          </span>
        </div>
      )}

      {/* Proximity Distance Overlay */}
      {selectedTag.isConnected && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/95 border-2 border-slate-700 py-2 px-4 rounded-xl shadow-2xl flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${selectedTag.distanceMetres <= 3 ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></div>
          <span className="text-slate-100 text-xs font-bold tracking-wide">
            Distância estimada:{' '}
            <strong className="text-amber-400 text-sm font-mono">{selectedTag.distanceMetres.toFixed(1)}m</strong>
          </span>
        </div>
      )}
    </div>
  );
}
