import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Bluetooth, Search, Check, 
  Glasses, Key, Wallet, Briefcase, Dog, Heart, Smartphone, Compass,
  Radio, Loader2
} from 'lucide-react';
import { TrackableTag } from '../types';

interface ScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTag: (tag: Omit<TrackableTag, 'id' | 'createdAt'>) => void;
}

// Icon dictionary matching key names
const ICONS_LIST = [
  { id: 'glasses', label: 'Óculos', icon: Glasses },
  { id: 'key', label: 'Chaves', icon: Key },
  { id: 'wallet', label: 'Carteira', icon: Wallet },
  { id: 'briefcase', label: 'Mochila', icon: Briefcase },
  { id: 'dog', label: 'Pet', icon: Dog },
  { id: 'heart', label: 'Medicação', icon: Heart },
  { id: 'smartphone', label: 'Controle', icon: Smartphone },
  { id: 'compass', label: 'Outro', icon: Compass },
];

export default function ScannerModal({ isOpen, onClose, onAddTag }: ScannerModalProps) {
  const [step, setStep] = useState<'scanning' | 'configure'>('scanning');
  const [tagName, setTagName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState<'glasses' | 'key' | 'wallet' | 'briefcase' | 'dog' | 'heart' | 'smartphone' | 'compass'>('glasses');
  const [scanPulse, setScanPulse] = useState(0);

  // Restart modal state when opened
  useEffect(() => {
    if (isOpen) {
      setStep('scanning');
      setTagName('');
      setSelectedIcon('glasses');
      
      // Simulate radar scanning for exactly 3 seconds
      const timer = setTimeout(() => {
        setStep('configure');
      }, 3000);

      // Simple animation pulse ticker
      const pulseInterval = setInterval(() => {
        setScanPulse((prev) => prev + 1);
      }, 750);

      return () => {
        clearTimeout(timer);
        clearInterval(pulseInterval);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagName.trim()) return;

    onAddTag({
      name: tagName.trim(),
      icon: selectedIcon,
      batteryLevel: 100, // New tags come fully charged
      isConnected: true,
      latitude: -23.55052 + (Math.random() - 0.5) * 0.004, // Mock dynamic coords nearby Paulista
      longitude: -46.633308 + (Math.random() - 0.5) * 0.004,
      lastSeenAddress: 'Cadastrado agora',
      distanceMetres: Number((Math.random() * 3 + 1).toFixed(1)), // Initial random distance (1-4m)
    });
    
    onClose();
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        id="scanner-modal-overlay"
      >
        <motion.div 
          className="bg-white w-full max-w-md rounded-3xl border-4 border-slate-900 overflow-hidden shadow-2xl flex flex-col"
          id="scanner-modal-container"
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="p-1.5 bg-sky-500 rounded-lg text-white animate-pulse">
                <Bluetooth className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold tracking-tight font-sans">Emparelhar Nova Tag</h2>
            </div>
            <button 
              id="close-scanner-btn"
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 rounded-full transition-colors font-bold border border-transparent hover:border-slate-700"
              aria-label="Fechar"
            >
              <X className="w-6 h-6 text-slate-400 hover:text-white" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[80vh]">
            {step === 'scanning' ? (
              /* Step 1: Simulated BLE Radar Wave */
              <div className="flex flex-col items-center justify-center py-8 text-center" id="scan-step-scanning">
                <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                  {/* Rotating sweep line */}
                  <motion.div 
                    className="absolute inset-0 rounded-full border border-sky-500/10"
                    style={{
                      background: 'conic-gradient(from 0deg, rgba(14, 165, 233, 0.4) 0deg, transparent 180deg, transparent 360deg)'
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 2 }}
                  />
                  
                  {/* Concentric rings pulsing */}
                  <div className="absolute inset-4 rounded-full border border-sky-400/20" />
                  <div className="absolute inset-10 rounded-full border border-sky-400/30" />
                  <div className="absolute inset-16 rounded-full border border-sky-400/40" />

                  <motion.div 
                    className="absolute bg-sky-100 p-6 rounded-full border-3 border-sky-500 shadow-xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Radio className="w-10 h-10 text-sky-600 animate-pulse" />
                  </motion.div>

                  {/* Simulated signal tag popping on radar */}
                  {scanPulse % 2 === 0 && (
                    <motion.div 
                      className="absolute top-8 right-12 text-sky-500"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [1, 1.5, 0], opacity: [1, 0.8, 0] }}
                      transition={{ duration: 1.2 }}
                    >
                      <div className="w-4 h-4 bg-sky-400 rounded-full border border-white shadow" />
                    </motion.div>
                  )}
                  {scanPulse % 3 === 0 && (
                    <motion.div 
                      className="absolute bottom-12 left-10 text-sky-500"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [1, 1.5, 0], opacity: [1, 0.8, 0] }}
                      transition={{ duration: 1.4, delay: 0.3 }}
                    >
                      <div className="w-4 h-4 bg-sky-400 rounded-full border border-white shadow" />
                    </motion.div>
                  )}
                </div>

                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Procurando Tag Bluetooth...</h3>
                <p className="text-slate-600 font-bold text-base mt-2 max-w-xs leading-relaxed">
                  Aproxime a micro-tag FindGlass deste telefone para concluir a conexão.
                </p>

                <div className="flex items-center gap-2 mt-6 bg-slate-100 px-4 py-2 rounded-xl text-slate-700 font-mono text-sm border-2 border-slate-200">
                  <Loader2 className="w-4.5 h-4.5 text-sky-500 animate-spin" />
                  <span>Módulo BLE Ativo...</span>
                </div>
              </div>
            ) : (
              /* Step 2: Form Input & Icon Selector for accessibility */
              <form onSubmit={handleSubmit} className="space-y-6" id="scan-step-configure">
                <div className="bg-emerald-50 border-2 border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3.5 mb-2">
                  <div className="bg-emerald-500 text-white rounded-full p-1.5">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-emerald-950 font-black text-base">Dispositivo Encontrado!</h4>
                    <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider">MACA: 0E:D2:C5:19:44:FF</span>
                  </div>
                </div>

                {/* Input Name field - massive size for aging users */}
                <div className="space-y-2">
                  <label htmlFor="tag-name-input" className="block text-slate-900 font-black text-lg">
                    Qual objeto você deseja monitorar?
                  </label>
                  <p className="text-slate-500 text-sm">
                    Digite um nome bem simples que você lembre facilmente (ex: Óculos da Vovó, Minha Mochila).
                  </p>
                  <input
                    id="tag-name-input"
                    type="text"
                    required
                    value={tagName}
                    onChange={(e) => setTagName(e.target.value)}
                    placeholder="Ex: Óculos do Vovô, Chapa..."
                    className="w-full text-slate-900 text-lg font-bold px-4 py-3.5 rounded-2xl border-3 border-slate-350 focus:border-sky-500 outline-none transition-all placeholder:text-slate-400 bg-slate-50 shadow-inner"
                    autoFocus
                  />
                </div>

                {/* Grid Icon selector */}
                <div className="space-y-2">
                  <span className="block text-slate-900 font-black text-lg">
                    Escolha um desenho explicativo:
                  </span>
                  <div className="grid grid-cols-4 gap-3 pt-2">
                    {ICONS_LIST.map((item) => {
                      const IconComponent = item.icon;
                      const isSelected = selectedIcon === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedIcon(item.id as any)}
                          className={`flex flex-col items-center justify-center p-3 rounded-2xl border-3 transition-all ${
                            isSelected 
                              ? 'bg-sky-50 border-sky-600 scale-[1.03] text-sky-700 shadow-lg font-bold' 
                              : 'bg-white border-slate-200 hover:border-slate-350 text-slate-600'
                          }`}
                        >
                          <IconComponent className={`w-8 h-8 mb-1.5 ${isSelected ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                          <span className="text-xs font-bold leading-tight line-clamp-1">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Big full-width call to action to submit */}
                <button
                  id="submit-tag-btn"
                  type="submit"
                  disabled={!tagName.trim()}
                  className={`w-full py-4 px-6 rounded-2xl font-black text-lg shadow-xl cursor-pointer ${
                    tagName.trim()
                      ? 'bg-slate-900 text-white hover:bg-slate-850 active:scale-[0.98]'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  } transition-all`}
                >
                  Concluir Cadastro da Tag
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
