import React from 'react';
import {
  Play,
  Pause,
  FastForward,
  RotateCcw,
  Sparkles,
  Layers,
  FileText,
  User,
  Compass,
  Crosshair,
  Zap,
} from 'lucide-react';
import { CelestialObject } from '../types';
import { soundEngine } from '../utils/audioSynth';

interface HUDControlsProps {
  selectedObject: CelestialObject | null;
  onOpenDossier: (obj: CelestialObject) => void;
  orbitSpeedMultiplier: number;
  setOrbitSpeedMultiplier: (speed: number) => void;
  showOrbits: boolean;
  setShowOrbits: (val: boolean | ((prev: boolean) => boolean)) => void;
  showGlow: boolean;
  setShowGlow: (val: boolean | ((prev: boolean) => boolean)) => void;
  showLabels: boolean;
  setShowLabels: (val: boolean | ((prev: boolean) => boolean)) => void;
  showRaceAvatarsOnZoom: boolean;
  setShowRaceAvatarsOnZoom: (val: boolean | ((prev: boolean) => boolean)) => void;
  onResetView: () => void;
}

export const HUDControls: React.FC<HUDControlsProps> = ({
  selectedObject,
  onOpenDossier,
  orbitSpeedMultiplier,
  setOrbitSpeedMultiplier,
  showOrbits,
  setShowOrbits,
  showGlow,
  setShowGlow,
  showLabels,
  setShowLabels,
  showRaceAvatarsOnZoom,
  setShowRaceAvatarsOnZoom,
  onResetView,
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none p-3 sm:p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-3">
        {/* Left Side: Orbit & Render Viewport Cyber Toggles */}
        <div className="cyber-panel cyber-cut px-3.5 py-2.5 pointer-events-auto flex flex-wrap items-center gap-2 border border-cyan-500/40 text-xs font-tech">
          {/* Cyber Orbit Speed Buttons */}
          <div className="flex items-center gap-1 bg-[#030614] p-1 rounded border border-cyan-900/60">
            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setOrbitSpeedMultiplier(0);
              }}
              className={`p-1.5 rounded transition-all ${
                orbitSpeedMultiplier === 0
                  ? 'bg-pink-500/30 text-pink-300 font-bold border border-pink-500/60 shadow-[0_0_8px_rgba(255,0,127,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Пауза движения планет"
            >
              <Pause className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setOrbitSpeedMultiplier(1);
              }}
              className={`px-2 py-1 rounded transition-all ${
                orbitSpeedMultiplier === 1
                  ? 'bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/60 shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Стандартная скорость орбит (1x)"
            >
              1x
            </button>
            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setOrbitSpeedMultiplier(2.5);
              }}
              className={`px-2 py-1 rounded transition-all ${
                orbitSpeedMultiplier === 2.5
                  ? 'bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/60 shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Ускорение (2.5x)"
            >
              2.5x
            </button>
            <button
              onClick={() => {
                soundEngine.playSelectBeep();
                setOrbitSpeedMultiplier(5);
              }}
              className={`px-2 py-1 rounded transition-all ${
                orbitSpeedMultiplier === 5
                  ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-500/60 shadow-[0_0_8px_rgba(255,190,11,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Варп-скорость (5x)"
            >
              <FastForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-5 w-px bg-cyan-900/60 hidden sm:block" />

          {/* Cyber Toggle Switches */}
          <button
            onClick={() => {
              soundEngine.playSelectBeep();
              setShowOrbits((prev) => !prev);
            }}
            className={`px-2.5 py-1.5 rounded border transition-all flex items-center gap-1.5 ${
              showOrbits
                ? 'bg-cyan-500/25 text-cyan-300 border-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.3)]'
                : 'bg-[#030614]/80 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Переключить отображение орбитальных линий"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold">ОРБИТЫ</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playSelectBeep();
              setShowGlow((prev) => !prev);
            }}
            className={`px-2.5 py-1.5 rounded border transition-all flex items-center gap-1.5 ${
              showGlow
                ? 'bg-cyan-500/25 text-cyan-300 border-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.3)]'
                : 'bg-[#030614]/80 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Переключить атмосферное свечение (Halo)"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span className="font-semibold">НЕОН-ХАЛО</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playSelectBeep();
              setShowLabels((prev) => !prev);
            }}
            className={`px-2.5 py-1.5 rounded border transition-all flex items-center gap-1.5 ${
              showLabels
                ? 'bg-cyan-500/25 text-cyan-300 border-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.3)]'
                : 'bg-[#030614]/80 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Переключить 3D метки объектов"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-semibold">МЕТКИ</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playSelectBeep();
              setShowRaceAvatarsOnZoom((prev) => !prev);
            }}
            className={`px-2.5 py-1.5 rounded border transition-all flex items-center gap-1.5 ${
              showRaceAvatarsOnZoom
                ? 'bg-purple-500/30 text-purple-300 border-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.4)]'
                : 'bg-[#030614]/80 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
            title="Морфинг в аватар расы при приближении Zoom > 2.5x"
          >
            <User className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-semibold">ZOOM-МОРФ &gt;2.5x</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playSelectBeep();
              onResetView();
            }}
            className="p-1.5 rounded bg-[#030614] hover:bg-cyan-950 text-slate-400 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500 transition-all"
            title="Сбросить камеру на общий вид галактики"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right Side: Active Target Telemetry Cyber Deck Panel */}
        {selectedObject && (
          <div className="cyber-panel cyber-cut-lg p-3.5 pointer-events-auto border border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.25)] w-full sm:w-80 flex flex-col gap-2.5 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-[11px] font-tech text-cyan-300 uppercase tracking-widest font-black">
                  ЦЕЛЬ // LOCK 100%
                </span>
              </div>
              <span className="text-[10px] font-tech text-pink-400 font-bold bg-pink-950/60 px-1.5 py-0.5 rounded border border-pink-500/40">
                {selectedObject.distanceFromEarth}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  src={selectedObject.race.image}
                  alt={selectedObject.race.name}
                  className="w-13 h-13 rounded border border-cyan-400 bg-[#020510] object-cover shadow-[0_0_10px_rgba(0,240,255,0.4)]"
                />
                <span className="absolute -bottom-1 -right-1 text-[8px] font-tech bg-cyan-950 text-cyan-300 px-1 rounded border border-cyan-400 font-bold">
                  {selectedObject.race.name.slice(0, 4)}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-orbitron font-extrabold text-white truncate flex items-center gap-1.5">
                  <span className="neon-text-cyan">{selectedObject.russianName}</span>
                </h3>
                <p className="text-xs font-rajdhani text-slate-300 font-semibold truncate">
                  {selectedObject.constellation}
                </p>
                <p className="text-[11px] text-slate-400 font-tech truncate">
                  Куратор: <span className="text-cyan-300 font-medium">{selectedObject.representative.name}</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                soundEngine.playScanTone();
                onOpenDossier(selectedObject);
              }}
              className="w-full py-2 px-3 rounded bg-cyan-500/25 hover:bg-cyan-500/40 border border-cyan-400 hover:border-cyan-300 text-cyan-200 hover:text-white text-xs font-tech font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_12px_rgba(0,240,255,0.35)]"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>ОТКРЫТЬ КИБЕР-ДОСЬЕ И ДАННЫЕ РАСЫ</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
