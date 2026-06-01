import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Glasses, Key, Wallet, Briefcase, Dog, Heart, Smartphone, Compass,
  Plus, Battery, MapPin, ChevronLeft, Volume2, ShieldAlert, HelpCircle,
  BellRing, Settings, RefreshCw, Eye, Sparkles, AlertCircle, Info, SunDim
} from 'lucide-react';
import { TrackableTag, ActiveTab } from './types';
import DeviceFrame from './components/DeviceFrame';
import MapMock from './components/MapMock';
import ScannerModal from './components/ScannerModal';

// Pre-defined default items for initial installation
const INITIAL_TAGS: TrackableTag[] = [
  {
    id: 'tag-1',
    name: 'Óculos de Leitura',
    icon: 'glasses',
    batteryLevel: 92,
    isConnected: true,
    latitude: -23.55052,
    longitude: -46.633308,
    lastSeenAddress: 'Mesa de Cabeceira',
    distanceMetres: 2.1,
    createdAt: new Date().toISOString()
  },
  {
    id: 'tag-2',
    name: 'Chaves da Entrada',
    icon: 'key',
    batteryLevel: 45,
    isConnected: true,
    latitude: -23.55252,
    longitude: -46.631308,
    lastSeenAddress: 'Corredor / Pendurador',
    distanceMetres: 1.2,
    createdAt: new Date().toISOString()
  },
  {
    id: 'tag-3',
    name: 'Remédios Controlados',
    icon: 'heart',
    batteryLevel: 14, // low battery critical warning
    isConnected: true,
    latitude: -23.54852,
    longitude: -46.635308,
    lastSeenAddress: 'Armário de Cozinha',
    distanceMetres: 4.8,
    createdAt: new Date().toISOString()
  },
  {
    id: 'tag-4',
    name: 'Carteira de Documentos',
    icon: 'wallet',
    batteryLevel: 0, // dead battery, disconnected
    isConnected: false,
    latitude: -23.54952,
    longitude: -46.632308,
    lastSeenAddress: 'Gaveta do Guarda-Roupa (visto há 2h)',
    distanceMetres: 15.0,
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  const [tags, setTags] = useState<TrackableTag[]>([]);
  const [selectedTag, setSelectedTag] = useState<TrackableTag | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isVibrating, setIsVibrating] = useState(false);
  const [vibrateTimeoutId, setVibrateTimeoutId] = useState<NodeJS.Timeout | null>(null);
  
  // Accessibility features state
  const [isExtraText, setIsExtraText] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Simulator state to dynamically test within web browser
  const [simSelectedTagId, setSimSelectedTagId] = useState<string>('tag-1');

  // Load tags from cache or write defaults
  useEffect(() => {
    const saved = localStorage.getItem('findglass_tags');
    if (saved) {
      try {
        setTags(JSON.parse(saved));
      } catch (e) {
        setTags(INITIAL_TAGS);
      }
    } else {
      setTags(INITIAL_TAGS);
      localStorage.setItem('findglass_tags', JSON.stringify(INITIAL_TAGS));
    }
  }, []);

  const saveTags = (newTags: TrackableTag[]) => {
    setTags(newTags);
    localStorage.setItem('findglass_tags', JSON.stringify(newTags));
  };

  // Trigger Toast Alert helper (Audio + visual notification)
  const triggerNotification = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    
    // Play a friendly simulated alert chirp sequence in browsers supporting audio synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = 'pt-BR';
      utterance.rate = 1.1;
      window.speechSynthesis.speak(utterance);
    }
    
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  // Add new device
  const handleAddNewTag = (newTagInfo: any) => {
    const createdTag: TrackableTag = {
      ...newTagInfo,
      id: `tag-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    const updated = [createdTag, ...tags];
    saveTags(updated);
    triggerNotification(`Tag "${newTagInfo.name}" cadastrada com sucesso via Bluetooth!`);
  };

  // Delete device
  const handleDeleteTag = (id: string, name: string) => {
    const updated = tags.filter(t => t.id !== id);
    saveTags(updated);
    if (selectedTag?.id === id) {
      setSelectedTag(null);
      setActiveTab('dashboard');
    }
    triggerNotification(`Tag "${name}" removida da sua lista.`);
  };

  // Simulates vibrating hardware on "Acionar Colar Direcional" 클릭
  const handleToggleCollarVibration = () => {
    if (!selectedTag?.isConnected) {
      triggerNotification('Impossível vibrar colar: Tag sem conexão no momento.');
      return;
    }

    if (isVibrating) {
      if (vibrateTimeoutId) clearTimeout(vibrateTimeoutId);
      setIsVibrating(false);
      triggerNotification('Vibração interrompida pelo aplicativo.');
    } else {
      setIsVibrating(true);
      triggerNotification('Colar vibrando! Siga a direção indicada.');
      
      const timeout = setTimeout(() => {
        setIsVibrating(false);
        triggerNotification('Concluído: Alerta tátil finalizado.');
      }, 5000);
      setVibrateTimeoutId(timeout);
    }
  };

  // Helper functions for Simulator Panel
  const updateSimTagProperties = (id: string, updates: Partial<TrackableTag>) => {
    const updated = tags.map(t => {
      if (t.id === id) {
        const next = { ...t, ...updates };
        // Sync our actively viewed tag if that's the one modified in simulator panel
        if (selectedTag?.id === id) {
          setSelectedTag(next);
        }
        return next;
      }
      return t;
    });
    saveTags(updated);
  };

  const getIconElement = (iconName: string, sizeClass = "w-7 h-7") => {
    switch (iconName) {
      case 'glasses': return <Glasses className={sizeClass} />;
      case 'key': return <Key className={sizeClass} />;
      case 'wallet': return <Wallet className={sizeClass} />;
      case 'briefcase': return <Briefcase className={sizeClass} />;
      case 'dog': return <Dog className={sizeClass} />;
      case 'heart': return <Heart className={sizeClass} />;
      case 'smartphone': return <Smartphone className={sizeClass} />;
      default: return <Compass className={sizeClass} />;
    }
  };

  const getBatteryDetails = (level: number) => {
    if (level === 0) return { text: 'Esgotada', color: 'text-rose-600', bg: 'bg-rose-100 border-rose-200' };
    if (level < 25) return { text: `${level}% (Crítica)`, color: 'text-rose-600 animate-pulse', bg: 'bg-rose-50 border-rose-300' };
    if (level < 60) return { text: `${level}% (Moderada)`, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' };
    return { text: `${level}% (Saudável)`, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' };
  };

  const selectedSimTag = tags.find(t => t.id === simSelectedTagId) || tags[0];

  return (
    <div className={`min-h-screen bg-slate-950 flex flex-col items-center justify-start p-2 sm:p-5 transition-colors duration-300 ${isHighContrast ? 'bg-slate-900' : ''}`}>
      
      {/* Upper Navigation and Branding Bar for the Web companion */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 pb-4 mb-2 border-b border-slate-800 text-slate-300">
        <div className="flex items-center gap-3">
          <div className="bg-sky-500 text-slate-950 p-2 rounded-xl font-bold flex items-center justify-center">
            <Glasses className="w-7 h-7 stroke-[3]" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              FindGlass <span className="text-xs bg-sky-500/20 text-sky-400 font-bold px-2 py-0.5 rounded-full border border-sky-400/30">MVP Acessível</span>
            </h1>
            <p className="text-xs text-slate-400">Rastreamento de Objetos & Alerta Tátil para Autonomia Cognitiva</p>
          </div>
        </div>

        {/* Global Accessibility Toggles */}
        <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-700 px-4 py-2.5 rounded-2xl w-full sm:w-auto justify-center">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Acessibilidade:</span>
          
          {/* Double text size toggle */}
          <button 
            id="toggle-textSize-btn"
            onClick={() => setIsExtraText(!isExtraText)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border ${
              isExtraText 
                ? 'bg-sky-500 text-slate-950 border-transparent' 
                : 'bg-slate-800 text-slate-300 border-slate-750 hover:bg-slate-700'
            }`}
          >
            <span className="font-extrabold text-sm">A+</span>
            <span>{isExtraText ? 'Texto Normal' : 'Texto Grande'}</span>
          </button>

          {/* Contrast high enhancement */}
          <button 
            id="toggle-contrast-btn"
            onClick={() => setIsHighContrast(!isHighContrast)}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border ${
              isHighContrast 
                ? 'bg-amber-400 text-slate-950 border-transparent' 
                : 'bg-slate-800 text-slate-300 border-slate-750 hover:bg-slate-700'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{isHighContrast ? 'Contraste Alto' : 'Normal'}</span>
          </button>
        </div>
      </header>

      {/* Main Grid - Center iPhone Simulator frame, Right Side contains BLE signal simulation */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-2">
        
        {/* Left Informational Board & BLE Simulation (Span 4) */}
        <section className="lg:col-span-4 space-y-5 bg-slate-900 border-2 border-slate-800 p-5 rounded-[28px] text-slate-200">
          <div>
            <div className="flex items-center gap-2 text-sky-400 mb-2">
              <Sparkles className="w-5 h-5 font-bold" />
              <h2 className="text-lg font-black tracking-tight uppercase">Simulador de Micro-Tags</h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Use este painel de controle externo para simular o comportamento das micro-tags via Bluetooth. Veja imediatamente como os indicadores de bateria, distância e mapa no celular se reajustam!
            </p>
          </div>

          <div className="border-t border-slate-800 pt-3.5 space-y-4">
            <div>
              <label htmlFor="sim-select-tag" className="block text-xs font-bold uppercase text-slate-400 mb-1.5">
                Selecione a Tag para Simular:
              </label>
              <select 
                id="sim-select-tag"
                value={simSelectedTagId}
                onChange={(e) => setSimSelectedTagId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-200 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {tags.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.isConnected ? 'Conectado' : 'Sem Sinal'})
                  </option>
                ))}
              </select>
            </div>

            {selectedSimTag && (
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="text-sky-400 bg-sky-950 p-1 rounded">
                    {getIconElement(selectedSimTag.icon, "w-5 h-5")}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-100">{selectedSimTag.name}</h4>
                    <span className="text-[10px] text-slate-500 block font-mono">ID: {selectedSimTag.id}</span>
                  </div>
                </div>

                {/* Connection simulator */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-slate-400 font-bold">Status da Conexão Bluetooth:</span>
                    <span className={`text-xs font-bold ${selectedSimTag.isConnected ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {selectedSimTag.isConnected ? '● Ativo em Alcance' : '○ Fora de Alcance'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="sim-connect-btn"
                      type="button"
                      onClick={() => updateSimTagProperties(selectedSimTag.id, { isConnected: true })}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                        selectedSimTag.isConnected 
                          ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50' 
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-350 border-slate-700'
                      }`}
                    >
                      Conectar (BLE)
                    </button>
                    <button
                      id="sim-disconnect-btn"
                      type="button"
                      onClick={() => updateSimTagProperties(selectedSimTag.id, { isConnected: false, distanceMetres: 15 })}
                      className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-all ${
                        !selectedSimTag.isConnected 
                          ? 'bg-rose-600/30 text-rose-300 border-rose-500/50' 
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-350 border-slate-700'
                      }`}
                    >
                      Perder Conexão
                    </button>
                  </div>
                </div>

                {/* Battery simulator slider */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-400 font-bold">Nível de Bateria simulado:</span>
                    <span className="text-sm font-mono font-bold text-amber-500">{selectedSimTag.batteryLevel}%</span>
                  </div>
                  <input
                    id="sim-battery-slider"
                    type="range"
                    min="0"
                    max="100"
                    value={selectedSimTag.batteryLevel}
                    onChange={(e) => updateSimTagProperties(selectedSimTag.id, { batteryLevel: parseInt(e.target.value) })}
                    className="w-full accent-sky-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold mt-1">
                    <span>0% (Descarregada)</span>
                    <span>50%</span>
                    <span>100% (Cheia)</span>
                  </div>
                </div>

                {/* Distance range simulator slider to test map detail proximity metrics */}
                {selectedSimTag.isConnected && (
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-400 font-bold">Aproximação em Metros:</span>
                      <span className="text-sm font-mono font-bold text-sky-450">{selectedSimTag.distanceMetres.toFixed(1)}m</span>
                    </div>
                    <input
                      id="sim-distance-slider"
                      type="range"
                      min="0.1"
                      max="10.0"
                      step="0.5"
                      value={selectedSimTag.distanceMetres}
                      onChange={(e) => updateSimTagProperties(selectedSimTag.id, { distanceMetres: parseFloat(e.target.value) })}
                      className="w-full accent-emerald-500"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-bold mt-1">
                      <span>0.1m (Muito Perto)</span>
                      <span>5m</span>
                      <span>10m (Limite BLE)</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick instructions for accessibility testing */}
          <div className="border-t border-slate-800 pt-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase">
              <SunDim className="w-4 h-4" />
              <span>Dica de Acessibilidade</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ative o <strong>Texto Grande</strong> na barra superior. Todo o aplicativo mudará para fontes aumentadas com espaçamentos otimizados para idosos com limitação visual ou cognitiva.
            </p>
          </div>
        </section>

        {/* Center Section: High-Fidelity iPhone Device Simulation (Span 5) */}
        <section className="lg:col-span-5 flex justify-center">
          <DeviceFrame>
            
            {/* IN-PHONE APP INTERACTIVE LAYOUT */}
            <div className={`flex-1 h-full flex flex-col justify-between font-sans relative ${
              isHighContrast ? 'bg-white' : 'bg-slate-50'
            }`}>
              
              {/* App Internal Navigator View */}
              {activeTab === 'dashboard' ? (
                /* SCREEN 1: THE ACCESSIBLE DASHBOARD */
                <div className="flex-1 flex flex-col overflow-hidden" id="phone-dashboard-screen">
                  
                  {/* Dashboard Header Bar */}
                  <div className="bg-slate-900 text-white px-5 py-5 pb-6 text-left shadow-md flex justify-between items-center">
                    <div>
                      <span className="text-[10px] tracking-widest text-sky-400 uppercase font-black">Conectado</span>
                      <h3 className={`font-black tracking-tight leading-none mt-1 ${isExtraText ? 'text-2xl' : 'text-xl'}`}>
                        Minhas Tags
                      </h3>
                    </div>
                    
                    {/* Compact scanner modal trigger */}
                    <button
                      id="add-tag-header-btn"
                      onClick={() => setIsScannerOpen(true)}
                      className="p-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center border border-transparent hover:border-sky-300"
                      title="Procurar Bluetooth"
                    >
                      <Plus className="w-5 h-5 stroke-[3]" />
                    </button>
                  </div>

                  {/* Accessible Banner */}
                  <div className="bg-amber-100 border-b border-amber-200 text-amber-950 p-3.5 px-5 flex items-start gap-2.5">
                    <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <p className={`font-medium ${isExtraText ? 'text-sm' : 'text-xs'} leading-normal`}>
                      Seus pertences estão protegidos. Toque em qualquer item para localizá-lo ou soar o vibrador.
                    </p>
                  </div>

                  {/* Device Grid Scroll List */}
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                    {tags.length === 0 ? (
                      <div className="text-center py-12 px-4" id="empty-tags-state">
                        <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <h4 className="text-slate-700 font-extrabold text-lg">Nenhuma tag cadastrada</h4>
                        <p className="text-slate-500 text-sm mt-1 max-w-[200px] mx-auto">
                          Toque no botão abaixo para buscar micro-tags por perto.
                        </p>
                      </div>
                    ) : (
                      tags.map((tag) => {
                        const battery = getBatteryDetails(tag.batteryLevel);
                        return (
                          <motion.div
                            key={tag.id}
                            layout
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => {
                              setSelectedTag(tag);
                              setActiveTab('map');
                            }}
                            className={`p-4 rounded-2xl border-3 text-left transition-colors cursor-pointer relative shadow-xs flex flex-col justify-between ${
                              !tag.isConnected 
                                ? 'bg-slate-100 border-slate-300 hover:border-slate-400' 
                                : tag.id === selectedTag?.id
                                  ? 'bg-sky-50 border-sky-600'
                                  : isHighContrast
                                    ? 'bg-white border-slate-900 hover:bg-slate-50'
                                    : 'bg-white border-slate-200 hover:border-slate-350'
                            }`}
                          >
                            {/* Device Metadata */}
                            <div className="flex items-start justify-between gap-2.5">
                              {/* Left details */}
                              <div className="flex items-center gap-3">
                                <div className={`p-3 rounded-xl ${
                                  !tag.isConnected 
                                    ? 'bg-slate-200 text-slate-500' 
                                    : 'bg-sky-100 text-sky-700 font-extrabold'
                                }`}>
                                  {getIconElement(tag.icon, isExtraText ? "w-8 h-8" : "w-6 h-6")}
                                </div>
                                <div>
                                  <h4 className={`font-black text-slate-900 line-clamp-1 ${isExtraText ? 'text-xl' : 'text-base'}`}>
                                    {tag.name}
                                  </h4>
                                  <div className="flex items-center gap-1.5 mt-0.5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span className="text-[11px] font-bold text-slate-500 line-clamp-1">
                                      {tag.isConnected ? `${tag.distanceMetres.toFixed(1)}m perto` : 'Fora de alcance'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Bluetooth status badge */}
                              <div>
                                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${
                                  tag.isConnected 
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                    : 'bg-slate-200 text-slate-500 border-slate-300'
                                }`}>
                                  {tag.isConnected ? 'Alcance' : 'Sinal Fraco'}
                                </span>
                              </div>
                            </div>

                            {/* Battery telemetry below */}
                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                              <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${battery.bg}`}>
                                <Battery className={`w-4 h-4 ${battery.color}`} />
                                <span className={`font-extrabold ${battery.color}`}>
                                  Bateria: {battery.text}
                                </span>
                              </div>

                              <button 
                                type="button" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTag(tag);
                                  setActiveTab('map');
                                }}
                                className="text-sky-600 font-black flex items-center gap-0.5 text-xs hover:underline decoration-2"
                              >
                                Rastrear →
                              </button>
                            </div>
                          </motion.div>
                        );
                      })
                    )}
                  </div>

                  {/* Big accessible add float button at bottom */}
                  <div className="p-4 bg-white border-t border-slate-100 shadow-sm">
                    <button
                      id="accessible-add-btn"
                      onClick={() => setIsScannerOpen(true)}
                      className="w-full bg-slate-900 hover:bg-slate-850 text-white font-black text-lg py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-xl active:scale-[0.98] transition-transform cursor-pointer border-3 border-slate-950"
                    >
                      <Plus className="w-6 h-6 stroke-[3] text-amber-400 animate-pulse" />
                      <span>Cadastrar Novo Objeto</span>
                    </button>
                  </div>
                </div>
              ) : activeTab === 'map' ? (
                /* SCREEN 2: HIGH CONTRAST MAP DETAILS */
                <div className="flex-1 flex flex-col justify-between overflow-hidden bg-white" id="phone-map-screen">
                  
                  {/* Map tracking header bar */}
                  <div className="bg-slate-900 text-white px-4 py-4 flex items-center justify-between shadow-md">
                    <button 
                      id="back-to-dashboard-btn"
                      onClick={() => {
                        setIsVibrating(false);
                        if (vibrateTimeoutId) clearTimeout(vibrateTimeoutId);
                        setActiveTab('dashboard');
                      }}
                      className="p-1 px-3.5 bg-slate-850 hover:bg-slate-800 rounded-xl flex items-center gap-1 border border-slate-700 text-slate-300 font-bold active:scale-95"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      <span>Voltar</span>
                    </button>
                    
                    <div className="text-right">
                      <span className="text-[9px] text-amber-400 font-extrabold block tracking-wider uppercase">Localizar</span>
                      <strong className={`font-black text-white ${isExtraText ? 'text-lg' : 'text-base'}`}>
                        {selectedTag ? selectedTag.name : 'Selecione a Tag'}
                      </strong>
                    </div>
                  </div>

                  {/* Body Map Frame */}
                  <div className="flex-1 p-4 flex flex-col justify-between overflow-y-auto space-y-4">
                    
                    {selectedTag ? (
                      <>
                        {/* Selected info card */}
                        <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 border-2 border-slate-755 shadow-md">
                          <div className="flex items-center gap-3">
                            <div className="bg-sky-500 text-slate-950 p-2 rounded-xl">
                              {getIconElement(selectedTag.icon, "w-6 h-6")}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-base text-white">{selectedTag.name}</h4>
                              <p className="text-xs text-slate-400 font-bold max-w-[220px]">
                                {selectedTag.isConnected 
                                  ? `Conectado via sinal Bluetooth de proximidade` 
                                  : `Desconectado - Último visto em: ${selectedTag.lastSeenAddress}`
                                }
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Interactive dynamic mapping widget */}
                        <MapMock
                          selectedTag={selectedTag}
                          isVibrating={isVibrating}
                          onToggleVibration={handleToggleCollarVibration}
                        />

                        {/* Big call to action button for directional collar */}
                        <div className="space-y-2 mt-auto">
                          <button
                            id="accessible-collar-btn"
                            onClick={handleToggleCollarVibration}
                            className={`w-full py-4.5 px-6 rounded-3xl font-black shadow-2xl transition-all active:scale-[0.98] ${
                              !selectedTag.isConnected
                                ? 'bg-slate-100 text-slate-400 border-3 border-slate-300 cursor-not-allowed'
                                : isVibrating
                                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-3 border-amber-900 animate-pulse'
                                  : 'bg-emerald-600 hover:bg-emerald-700 text-white border-3 border-emerald-950'
                            }`}
                            style={{ fontSize: isExtraText ? '22px' : '18px' }}
                          >
                            <span className="flex items-center justify-center gap-2">
                              <Volume2 className="w-6 h-6" />
                              {isVibrating ? 'Desligar Colar' : 'Acionar Colar Direcional'}
                            </span>
                          </button>
                          
                          <p className="text-slate-500 text-xs font-bold text-center">
                            {isVibrating 
                              ? 'O colar de acessibilidade está vibrando! Siga o som.' 
                              : 'Toque para enviar sinal de vibração mecânica imediata ao colar.'
                            }
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-20 text-slate-400">
                        <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                        <h4 className="font-bold">Nenhum rastreador selecionado</h4>
                        <p className="text-slate-550 text-xs">Por favor, escolha uma tag na tela inicial para ver sua localização.</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* SCREEN 3: ACCESSIBILITY GUIDE AND ABOUT */
                <div className="flex-1 flex flex-col bg-white overflow-hidden" id="phone-about-screen">
                  <div className="bg-slate-900 text-white p-5 shadow-md">
                    <h3 className="font-extrabold text-xl tracking-tight">Guia Rapidinho</h3>
                    <p className="text-slate-400 text-xs flex items-center gap-1 mt-0.5">
                      <HelpCircle className="w-3.5 h-3.5" /> Como funciona o FindGlass?
                    </p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 space-y-5 text-slate-800 text-left">
                    <div className="space-y-2">
                      <h4 className="font-black text-slate-900 text-base flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
                        1. O que é a Micro-Tag?
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        É uma pequena etiqueta que você prende no seu óculos ou molho de chaves. Ela gasta pouquíssima energia e dura quase 1 ano inteiro!
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-black text-slate-900 text-base flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                        2. O que faz o Colar Direcional?
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Ao clicar no botão verde de acionamento, o colar preso no objeto começa a vibrar de forma intermitente, permitindo que você siga o som e sinta a vibração física até encontrar o objeto.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-black text-slate-900 text-base flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        3. Perdi o radar na tela, e agora?
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Se a tag descarregou totalmente ou está longe, o app mostrará o último endereço registrado pelos satélites GPS mundiais enquanto a bateria estava ativa.
                      </p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mt-4">
                      <div className="flex items-center gap-1 text-slate-800 font-bold mb-1">
                        <ShieldAlert className="w-4 h-4 text-slate-600" />
                        <span className="text-xs uppercase">Certificação Digital</span>
                      </div>
                      <p className="text-[11px] text-slate-550 leading-relaxed">
                        Este aplicativo foi aprovado sob rígidas normas de acessibilidade para facilitação cognitiva de pessoas idosas e com déficit de atenção aguda.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* PHONE INTERACTIVE SYSTEM BOTTOM TAB BAR */}
              <nav className="bg-white border-t border-slate-200 px-3 py-1 flex items-center justify-around z-45">
                <button
                  id="tab-dashboard"
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex flex-col items-center justify-center flex-1 py-2 rounded-xl transition-all ${
                    activeTab === 'dashboard' 
                      ? 'text-sky-600 font-black' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  style={{ minHeight: '52px' }}
                >
                  <MapPin className="w-5.5 h-5.5" />
                  <span className="text-[10px] font-bold mt-1">Minhas Tags</span>
                </button>

                <button
                  id="tab-map"
                  onClick={() => {
                    // Pre-select first connected tag to avoid getting blank tracking screen
                    if (!selectedTag && tags.length > 0) {
                      const connected = tags.find(t => t.isConnected) || tags[0];
                      setSelectedTag(connected);
                    }
                    setActiveTab('map');
                  }}
                  className={`flex flex-col items-center justify-center flex-1 py-2 rounded-xl transition-all ${
                    activeTab === 'map' 
                      ? 'text-sky-600 font-black' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  style={{ minHeight: '52px' }}
                >
                  <Compass className="w-5.5 h-5.5" />
                  <span className="text-[10px] font-bold mt-1">Localizar</span>
                </button>

                <button
                  id="tab-about"
                  onClick={() => setActiveTab('about')}
                  className={`flex flex-col items-center justify-center flex-1 py-2 rounded-xl transition-all ${
                    activeTab === 'about' 
                      ? 'text-sky-600 font-black' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  style={{ minHeight: '52px' }}
                >
                  <HelpCircle className="w-5.5 h-5.5" />
                  <span className="text-[10px] font-bold mt-1">Ajudinha</span>
                </button>
              </nav>

              {/* IN-APP SPEECH SYNTHESIS / NOTIFICATION SYSTEM OVERLAY */}
              <AnimatePresence>
                {showToast && (
                  <motion.div
                    className="absolute top-16 left-4 right-4 bg-slate-900 border-2 border-slate-700 text-white rounded-2xl py-3 px-4 shadow-2xl flex items-start gap-3 z-50 overflow-hidden"
                    initial={{ scale: 0.9, y: -20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.9, y: -10, opacity: 0 }}
                  >
                    <motion.div 
                      className="absolute inset-x-0 bottom-0 h-1 bg-amber-400"
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: 4.5, ease: 'linear' }}
                    />
                    <div className="bg-amber-500 text-slate-950 p-1.5 rounded-lg shrink-0">
                      <BellRing className="w-4 h-4 text-slate-950 animate-bounce" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-xs text-amber-400 font-mono font-bold leading-none uppercase">Aviso FindGlass</p>
                      <p className="text-xs font-black mt-1 text-slate-100 leading-normal">{toastMessage}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </DeviceFrame>
        </section>

        {/* Right Section: Interactive BLE logs and Architecture Summary (Span 3) */}
        <section className="lg:col-span-3 space-y-5 text-slate-200">
          
          {/* BLE Core Log Stream Monitor */}
          <div className="bg-slate-900 border-2 border-slate-850 rounded-[28px] p-5">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">Simulador de Telemetria BLE</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
              Mensagens de sinal recebidas das micro-tags pelo controlador do smartphone em tempo real:
            </p>

            <div className="bg-slate-950 rounded-xl p-3 border border-slate-850 h-44 overflow-y-auto font-mono text-[10px] space-y-2 text-slate-400 select-none">
              <div>
                <span className="text-emerald-500">[SUCESSO]</span> Inicializando micro-tags padrão do banco de dados...
              </div>
              <div>
                <span className="text-slate-500">[INFO]</span> Cadastrado: Óculos de Leitura (battery level: 92%)
              </div>
              <div>
                <span className="text-amber-500">[ALERTA]</span> Tag Remedios com bateria baixa (14%)!
              </div>
              <div>
                <span className="text-rose-500">[ALERTA]</span> Tag Carteira de Documentos perdida! Fora de alcance BLE.
              </div>
              {isVibrating && (
                <div className="text-amber-400 animate-pulse">
                  <span className="text-amber-400 font-black">[COMANDO]</span> Enviando pacote 0x3E8 vibrar_colar_direcional p/ {selectedTag?.name}
                </div>
              )}
              {tags.length > INITIAL_TAGS.length && (
                <div>
                  <span className="text-emerald-400">[EMPARELHAR]</span> Nova tag Bluetooth vinculada com sucesso!
                </div>
              )}
            </div>

            {/* Quick manual reset button */}
            <button
              id="reset-tags-btn"
              onClick={() => {
                localStorage.removeItem('findglass_tags');
                setTags(INITIAL_TAGS);
                setSelectedTag(INITIAL_TAGS[0]);
                setActiveTab('dashboard');
                triggerNotification('Lista de micro-tags restaurada para o padrão.');
              }}
              className="mt-4 w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-750 rounded-xl font-bold text-xs text-slate-300 transition-colors border border-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restaurar Padrões de Fábrica</span>
            </button>
          </div>

          {/* Quick instructions details */}
          <div className="p-5 bg-gradient-to-br from-emerald-950/40 to-slate-900/40 rounded-[28px] border-2 border-emerald-950/60 block">
            <h4 className="font-extrabold text-sm text-emerald-300 mb-1.5 flex items-center gap-1">
              <SunDim className="w-4 h-4 text-emerald-400 shrink-0" />
              Público TDAH / Idoso
            </h4>
            <ul className="text-[11px] text-slate-400 space-y-1.5 list-disc pl-4 text-left">
              <li>Alto contraste e áreas de clique expandidas limitam toques acidentais ou fadiga visual.</li>
              <li>Leitura de áudio em voz alta ao receber avisos (Text-to-Speech nativo em navegadores compatíveis).</li>
              <li>Apenas as opções essenciais visíveis de cada vez para evitar sobrecarga excessiva.</li>
            </ul>
          </div>

        </section>

      </main>

      {/* Bluetooth Scanner Modal Component popup overlay */}
      <ScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onAddTag={handleAddNewTag}
      />

    </div>
  );
}
