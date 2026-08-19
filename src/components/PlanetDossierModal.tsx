import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Radio,
  Compass,
  Users,
  Building,
  Dna,
  Volume2,
  Target,
  Sparkles,
  Layers,
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  Crosshair,
} from 'lucide-react';
import { CelestialObject } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface PlanetDossierModalProps {
  object: CelestialObject | null;
  onClose: () => void;
  onFlyTo: (obj: CelestialObject) => void;
}

type TabType = 'overview' | 'race' | 'representative' | 'history' | 'comms';

export const PlanetDossierModal: React.FC<PlanetDossierModalProps> = ({
  object,
  onClose,
  onFlyTo,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [isAudioTransmitting, setIsAudioTransmitting] = useState(false);

  if (!object) return null;

  const handleCommsTest = () => {
    setIsAudioTransmitting(true);
    soundEngine.playScanTone();
    setTimeout(() => {
      setIsAudioTransmitting(false);
    }, 1400);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col cyber-panel cyber-cut-lg overflow-hidden border border-cyan-400 shadow-[0_0_40px_rgba(0,240,255,0.25)] text-slate-100"
        >
          {/* Cyberpunk Top Header Strip with Glitch & Scanline Details */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#030614] border-b border-cyan-500/40 relative">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Crosshair className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '10s' }} />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-pink-500 animate-ping shadow-[0_0_6px_#ff007f]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-tech tracking-widest text-cyan-400 uppercase font-black">
                    CYBER-DOSSIER // {object.id.toUpperCase()}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-pink-950/80 text-pink-300 border border-pink-500/50 font-tech font-bold">
                    {object.alliance}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-orbitron font-black text-white tracking-wider flex items-center gap-2">
                  <span className="neon-text-cyan">{object.russianName}</span>
                  <span className="text-sm font-rajdhani font-normal text-slate-400">({object.name})</span>
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  soundEngine.playSelectBeep();
                  onFlyTo(object);
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-400 text-cyan-300 text-xs font-tech font-bold transition-all shadow-[0_0_8px_rgba(0,240,255,0.3)]"
                title="Сфокусировать камеру 3D на объекте"
              >
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span>3D LOCK-ON</span>
              </button>
              <button
                onClick={() => {
                  soundEngine.playSelectBeep();
                  onClose();
                }}
                className="p-1.5 rounded hover:bg-pink-950/60 text-slate-400 hover:text-pink-300 border border-transparent hover:border-pink-500/50 transition-all"
                title="Закрыть карточку"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cyber Navigation Sub-Tabs */}
          <div className="flex items-center gap-1 px-4 py-2 bg-[#02050f]/90 border-b border-cyan-500/30 overflow-x-auto text-xs font-tech">
            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setActiveTab('overview');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all whitespace-nowrap font-bold ${
                activeTab === 'overview'
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyan-950/40'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>ОБЗОР И АСТРОМЕТРИЯ</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setActiveTab('race');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all whitespace-nowrap font-bold ${
                activeTab === 'race'
                  ? 'bg-pink-500/25 text-pink-200 border border-pink-400 shadow-[0_0_10px_rgba(255,0,127,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-pink-950/40'
              }`}
            >
              <Dna className="w-3.5 h-3.5" />
              <span>РАСА ({object.race.name})</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setActiveTab('representative');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all whitespace-nowrap font-bold ${
                activeTab === 'representative'
                  ? 'bg-amber-500/25 text-amber-200 border border-amber-400 shadow-[0_0_10px_rgba(255,190,11,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-amber-950/40'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>ПРЕДСТАВИТЕЛЬ ({object.representative.name})</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setActiveTab('history');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all whitespace-nowrap font-bold ${
                activeTab === 'history'
                  ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400 shadow-[0_0_10px_rgba(0,255,128,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-emerald-950/40'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>{object.isSubsurfaceBase ? 'КИБЕР-АРХИТЕКТУРА' : 'ИСТОРИЯ И РОЛЬ'}</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setActiveTab('comms');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition-all whitespace-nowrap font-bold ${
                activeTab === 'comms'
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyan-950/40'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>СУБСВЕТОВОЙ КАНАЛ</span>
            </button>
          </div>

          {/* Modal Body with Cyber Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar text-sm leading-relaxed">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Hologram Preview Sphere */}
                  <div className="flex flex-col items-center justify-center p-4 rounded bg-[#030614] border border-cyan-500/40 relative overflow-hidden group">
                    <div
                      className="w-28 h-28 rounded-full shadow-[0_0_30px_rgba(0,240,255,0.4)] relative flex items-center justify-center border border-cyan-300/40"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${object.color}, ${object.emissiveColor})`,
                      }}
                    >
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-cyan-400/20 to-pink-400/20" />
                      {object.hasRings && (
                        <div
                          className="absolute w-36 h-4 border border-cyan-300 rounded-full shadow-[0_0_8px_#00f0ff]"
                          style={{ transform: 'rotate(-25deg)' }}
                        />
                      )}
                    </div>
                    <span className="mt-3 text-xs font-tech text-cyan-300 uppercase tracking-widest font-black">
                      {object.type === 'base' ? '[ПОДПОВЕРХНОСТНАЯ БАЗА]' : '[ПЛАНЕТАРНЫЙ ОБЪЕКТ]'}
                    </span>
                  </div>

                  {/* Astrometry Data Block */}
                  <div className="md:col-span-2 space-y-3 p-4 rounded bg-[#030718]/80 border border-cyan-900/60">
                    <div className="grid grid-cols-2 gap-3 text-xs font-tech">
                      <div>
                        <span className="text-slate-400 block">СОЗВЕЗДИЕ:</span>
                        <span className="font-bold text-slate-100 text-sm">{object.constellation}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">РАССТОЯНИЕ:</span>
                        <span className="font-bold text-cyan-300 text-sm">{object.distanceFromEarth}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">СТАТУС ОБЪЕКТА:</span>
                        <span className="font-bold text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_4px_#00ff88]" />
                          {object.status}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">ПРИНАДЛЕЖНОСТЬ:</span>
                        <span className="font-bold text-pink-300">{object.alliance}</span>
                      </div>
                    </div>

                    {object.activities && (
                      <div className="pt-2 border-t border-cyan-900/50 text-xs">
                        <span className="text-cyan-400 font-tech block mb-1 font-bold">МИССИЯ И ДЕЯТЕЛЬНОСТЬ:</span>
                        <p className="text-slate-200">{object.activities}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Key Features List */}
                <div className="p-4 rounded bg-cyan-950/20 border border-cyan-500/30 space-y-2">
                  <h4 className="text-xs font-tech text-cyan-300 uppercase tracking-widest font-black flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    Ключевые Особенности и Характеристики
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {object.specialFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-[#030718] p-2.5 rounded border border-cyan-900/60">
                        <ChevronRight className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                        <span className="text-slate-200">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 2: RACE & BIOLOGY */}
            {activeTab === 'race' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded bg-[#030614] border border-pink-500/40">
                  {/* Race Avatar Image with Cyberpunk Frame */}
                  <div className="relative group shrink-0">
                    <div className="w-32 h-32 rounded overflow-hidden border-2 border-pink-500 shadow-[0_0_20px_rgba(255,0,127,0.35)] bg-slate-900 relative">
                      <img
                        src={object.race.image}
                        alt={object.race.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                      <div className="absolute bottom-1 right-1 text-[9px] font-tech text-pink-300 bg-black/80 px-1.5 py-0.5 rounded font-bold border border-pink-500/40">
                        BIO-SCAN 100%
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex-1 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h3 className="text-xl font-orbitron font-black text-pink-300">{object.race.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded bg-pink-950 text-pink-400 border border-pink-500/50 font-tech font-bold">
                        {object.race.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{object.race.description}</p>
                    {object.race.techLevel && (
                      <div className="text-[11px] font-tech text-amber-300 font-bold flex items-center justify-center sm:justify-start gap-1">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span>ТЕХНОЛОГИЧЕСКИЙ УРОВЕНЬ: {object.race.techLevel}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Biological & Civil Traits */}
                <div className="p-4 rounded bg-[#030718] border border-cyan-900/60 space-y-2">
                  <h4 className="text-xs font-tech text-pink-400 uppercase tracking-widest font-black flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
                    Расовые свойства и генетические способности
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {object.race.traits.map((trait, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded bg-pink-950/50 text-pink-300 border border-pink-500/40 text-xs font-tech font-semibold"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: REPRESENTATIVE */}
            {activeTab === 'representative' && (
              <div className="space-y-4">
                <div className="p-5 rounded bg-[#030614] border border-amber-500/40 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[11px] font-tech text-amber-400 uppercase font-black">
                        ОФИЦИАЛЬНЫЙ ПРЕДСТАВИТЕЛЬ СОЮЗА
                      </span>
                      <h3 className="text-xl font-orbitron font-black text-white mt-0.5">{object.representative.name}</h3>
                      <p className="text-xs font-semibold text-amber-300 mt-1">{object.representative.role}</p>
                    </div>
                    <div className="px-2.5 py-1 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-400 text-xs font-tech font-bold shadow-[0_0_8px_rgba(0,255,128,0.3)]">
                      АКТИВЕН В КОНТАКТЕ
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-3 border-t border-slate-800">
                    {object.representative.location && (
                      <div className="bg-[#030718] p-3 rounded border border-cyan-900/60">
                        <span className="text-slate-400 font-tech block">МЕСТОПОЛОЖЕНИЕ / БАЗА:</span>
                        <span className="text-slate-200 mt-0.5 block font-bold">{object.representative.location}</span>
                      </div>
                    )}
                    {object.representative.specialization && (
                      <div className="bg-[#030718] p-3 rounded border border-cyan-900/60">
                        <span className="text-slate-400 font-tech block">СПЕЦИАЛИЗАЦИЯ:</span>
                        <span className="text-slate-200 mt-0.5 block font-bold">{object.representative.specialization}</span>
                      </div>
                    )}
                  </div>

                  {object.representative.notes && (
                    <div className="p-3.5 rounded bg-amber-950/30 border border-amber-500/30 text-xs">
                      <span className="text-amber-400 font-tech block mb-1 font-bold">ЗАМЕТКИ И КУРАТОРСКИЙ ОТЧЕТ:</span>
                      <p className="text-slate-200 leading-relaxed">{object.representative.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: HISTORY & ARCHITECTURE */}
            {activeTab === 'history' && (
              <div className="space-y-4">
                {object.historicalRole && (
                  <div className="p-4 rounded bg-[#030614] border border-emerald-500/40 space-y-2">
                    <h4 className="text-xs font-tech text-emerald-400 uppercase tracking-widest font-black flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      Роль в истории Межзвездного Союза
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">{object.historicalRole}</p>
                  </div>
                )}

                {/* Subsurface Base Characteristics (Base #18 Moon) */}
                {object.characteristics && (
                  <div className="p-4 rounded bg-emerald-950/30 border border-emerald-500/40 space-y-2">
                    <h4 className="text-xs font-tech text-emerald-400 uppercase tracking-widest font-black">
                      Параметры и Среда (База №18)
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">{object.characteristics}</p>
                  </div>
                )}

                {object.architecture && (
                  <div className="p-4 rounded bg-cyan-950/20 border border-cyan-500/30 space-y-2">
                    <h4 className="text-xs font-tech text-cyan-400 uppercase tracking-widest font-black">
                      Архитектура и Внутреннее Устройство
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">{object.architecture}</p>
                  </div>
                )}

                {object.contingent && (
                  <div className="p-3.5 rounded bg-[#030718] border border-cyan-900/60 text-xs">
                    <span className="text-slate-400 font-tech block font-bold">КОНТИНГЕНТ И ПЕРСОНАЛ:</span>
                    <p className="text-slate-200 mt-1">{object.contingent}</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: SUB-SPACE COMMS */}
            {activeTab === 'comms' && (
              <div className="space-y-4">
                <div className="p-4 rounded bg-[#030614] border border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.25)] space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-tech text-cyan-400 block font-bold">КИБЕР-ШЛЮЗ СВЯЗИ С ЦИВИЛИЗАЦИЕЙ</span>
                      <span className="text-sm font-bold text-slate-100">
                        {object.russianName} ↔ Квантовый Ретранслятор Земли
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-tech text-emerald-400 font-bold">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shadow-[0_0_6px_#00ff88]" />
                      КАНАЛ АКТИВЕН
                    </div>
                  </div>

                  <div className="p-3 bg-black/80 rounded border border-cyan-900/60 font-tech text-xs space-y-1 text-cyan-300">
                    <p>&gt; ЧАСТОТА РЕЗОНАНСА: 1420.405 MHz (Квантово-астральный мост)</p>
                    <p>&gt; СУБСВЕТОВАЯ КОРРЕЛЯЦИЯ: 99.98% OK</p>
                    <p>&gt; ДИСТАНЦИЯ КОРРЕЛЯЦИИ: {object.distanceFromEarth}</p>
                    <p>&gt; КУРАТОР ПОТОКА: {object.representative.name}</p>
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={handleCommsTest}
                      disabled={isAudioTransmitting}
                      className="px-4 py-2 rounded bg-cyan-400 hover:bg-cyan-300 text-black font-black text-xs font-tech flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.5)]"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isAudioTransmitting ? 'ПЕРЕДАЧА СИГНАЛА...' : 'ТЕСТ КИБЕР-ТОНА'}</span>
                    </button>
                    <span className="text-[11px] font-tech text-slate-400">
                      Синтез аудиочастот Web Audio API
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Cyberpunk Footer Controls */}
          <div className="px-5 py-3 bg-[#030614] border-t border-cyan-500/40 flex items-center justify-between text-xs font-tech">
            <span className="text-slate-400 hidden sm:inline">
              Кликните по 3D-планете или используйте меню для навигации
            </span>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => {
                  soundEngine.playSelectBeep();
                  onFlyTo(object);
                  onClose();
                }}
                className="px-4 py-1.5 rounded bg-cyan-500/25 hover:bg-cyan-500/40 text-cyan-200 border border-cyan-400 font-bold transition-all shadow-[0_0_10px_rgba(0,240,255,0.3)]"
              >
                ПЕРЕЙТИ К ОБЪЕКТУ В 3D
              </button>
              <button
                onClick={() => {
                  soundEngine.playSelectBeep();
                  onClose();
                }}
                className="px-3 py-1.5 rounded bg-slate-900 hover:bg-pink-950 text-slate-300 hover:text-pink-300 border border-slate-800 hover:border-pink-500/50 font-semibold transition-all"
              >
                ЗАКРЫТЬ
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
