import React, { useState, useEffect } from 'react';
import {
  Maximize2,
  Minimize2,
  Search,
  Volume2,
  VolumeX,
  Compass,
  Radio,
  Zap,
  Activity,
} from 'lucide-react';
import { CelestialObject } from '../types';
import { CELESTIAL_OBJECTS } from '../data/celestialData';
import { soundEngine } from '../utils/audioSynth';

interface HUDHeaderProps {
  selectedObject: CelestialObject | null;
  onSelectObject: (obj: CelestialObject) => void;
  onOpenDossier: (obj: CelestialObject) => void;
}

export const HUDHeader: React.FC<HUDHeaderProps> = ({
  selectedObject,
  onSelectObject,
  onOpenDossier,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Monitor fullscreen change
  useEffect(() => {
    const checkFullscreen = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', checkFullscreen);
    return () => document.removeEventListener('fullscreenchange', checkFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    soundEngine.playSelectBeep();
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen().catch(() => {});
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen().catch(() => {});
        }
      }
    } catch {
      // Fullscreen policy fallback
    }
  };

  const toggleAudio = () => {
    const nextMuted = !isAudioMuted;
    setIsAudioMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.startCosmicHum();
      soundEngine.playSelectBeep();
    }
  };

  // Filter objects based on search
  const filteredObjects = CELESTIAL_OBJECTS.filter((obj) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      obj.russianName.toLowerCase().includes(q) ||
      obj.name.toLowerCase().includes(q) ||
      obj.constellation.toLowerCase().includes(q) ||
      obj.race.name.toLowerCase().includes(q) ||
      obj.representative.name.toLowerCase().includes(q)
    );
  });

  return (
    <header className="absolute top-0 left-0 right-0 z-30 pointer-events-none p-3 sm:p-4">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 max-w-7xl mx-auto">
        {/* Cyberpunk Logo & Alliance Title HUD */}
        <div className="cyber-panel cyber-cut px-4 py-2.5 flex items-center justify-between pointer-events-auto border border-cyan-500/40 relative group">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded bg-[#030818] border border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(0,240,255,0.4)]">
                <Compass className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '24s' }} />
              </div>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_8px_#ff007f] animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-orbitron font-black tracking-wider text-white flex items-center gap-1.5">
                  <span className="neon-text-cyan">CYBER //</span>
                  <span className="text-slate-100">СОЮЗ</span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-tech text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/90 border border-cyan-400/50 shadow-[0_0_8px_rgba(0,240,255,0.3)]">
                  <Activity className="w-3 h-3 text-pink-400 animate-pulse" />
                  ONLINE 256-BIT
                </span>
              </div>
              <p className="text-[11px] font-tech text-slate-400 flex items-center gap-1.5">
                <span className="text-cyan-400 font-semibold">SEC: ALPHA-137</span>
                <span>•</span>
                <span>Эслер • Диснит • Тумесоут • Бурхад • База №18</span>
              </p>
            </div>
          </div>
        </div>

        {/* Search & Top Cyber Action Utilities */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Cyber Search Input */}
          <div className="relative flex-1 sm:w-64 md:w-72">
            <div className="relative flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-cyan-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchDropdown(true);
                }}
                onFocus={() => setShowSearchDropdown(true)}
                placeholder="Кибер-поиск объектов / рас..."
                className="w-full pl-9 pr-3 py-2 text-xs font-tech rounded cyber-panel text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_12px_rgba(0,240,255,0.4)] border border-cyan-500/30 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-pink-400 hover:text-pink-300 text-xs font-tech font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Cyber Dropdown Search Results */}
            {showSearchDropdown && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1.5 cyber-panel rounded-lg overflow-hidden border border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.3)] z-40 max-h-64 overflow-y-auto">
                {filteredObjects.length === 0 ? (
                  <div className="p-3 text-xs font-tech text-pink-400 text-center font-bold">ОБЪЕКТЫ НЕ ОБНАРУЖЕНЫ</div>
                ) : (
                  filteredObjects.map((obj) => (
                    <button
                      key={obj.id}
                      onClick={() => {
                        soundEngine.playSelectBeep();
                        onSelectObject(obj);
                        setShowSearchDropdown(false);
                        setSearchQuery('');
                      }}
                      className="w-full p-2.5 flex items-center gap-3 text-left hover:bg-cyan-950/80 border-b border-slate-800 last:border-0 transition-colors"
                    >
                      <img
                        src={obj.race.image}
                        alt={obj.name}
                        className="w-6 h-6 rounded border border-cyan-400/80 shrink-0 object-cover shadow-[0_0_6px_rgba(0,240,255,0.5)]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                          <span className="text-cyan-300">{obj.russianName}</span>
                          <span className="text-[10px] text-pink-400">[{obj.type.toUpperCase()}]</span>
                        </div>
                        <div className="text-[10px] font-tech text-slate-400 truncate">
                          {obj.constellation} • Раса: {obj.race.name}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Audio Synth Toggle */}
          <button
            onClick={toggleAudio}
            className={`p-2.5 rounded cyber-panel border transition-all flex items-center justify-center ${
              isAudioMuted
                ? 'border-slate-800 text-slate-500 hover:text-slate-300'
                : 'border-cyan-400 text-cyan-300 bg-cyan-950/70 hover:bg-cyan-900 shadow-[0_0_10px_rgba(0,240,255,0.35)]'
            }`}
            title={isAudioMuted ? 'Включить кибер-аудио' : 'Выключить звук'}
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Fullscreen Cyber Button */}
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-3.5 py-2 rounded cyber-panel border border-pink-500/60 hover:border-pink-400 bg-pink-950/40 hover:bg-pink-950/80 text-pink-300 hover:text-white text-xs font-tech transition-all shadow-[0_0_12px_rgba(255,0,127,0.3)]"
            title="Полноэкранный режим (F / Кнопка)"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4 text-pink-400" /> : <Maximize2 className="w-4 h-4 text-pink-400" />}
            <span className="hidden sm:inline font-bold tracking-wider">
              {isFullscreen ? 'ОКНО' : 'FULLSCREEN'}
            </span>
          </button>
        </div>
      </div>

      {/* Cyber Quick Access Planet Selector Pills */}
      <div className="max-w-7xl mx-auto mt-2.5 flex items-center gap-2 overflow-x-auto pb-1 pointer-events-auto">
        {CELESTIAL_OBJECTS.map((obj, index) => {
          const isSelected = selectedObject?.id === obj.id;
          return (
            <button
              key={obj.id}
              onClick={() => {
                soundEngine.playSelectBeep();
                onSelectObject(obj);
              }}
              onDoubleClick={() => {
                soundEngine.playScanTone();
                onOpenDossier(obj);
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-tech transition-all whitespace-nowrap border ${
                isSelected
                  ? 'bg-cyan-950/90 text-cyan-200 border-cyan-400 shadow-[0_0_14px_rgba(0,240,255,0.5)] ring-1 ring-cyan-400 font-bold'
                  : 'cyber-panel text-slate-300 border-cyan-900/40 hover:border-cyan-400/70 hover:text-white hover:shadow-[0_0_8px_rgba(0,240,255,0.2)]'
              }`}
            >
              <span className="w-4 h-4 rounded flex items-center justify-center text-[10px] bg-cyan-500/20 text-cyan-300 font-black border border-cyan-500/40">
                {index + 1}
              </span>
              <span className="tracking-wide">{obj.russianName}</span>
              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_6px_#ff007f] animate-ping" />}
            </button>
          );
        })}
      </div>
    </header>
  );
};
