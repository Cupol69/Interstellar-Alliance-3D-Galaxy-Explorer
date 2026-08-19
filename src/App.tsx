import React, { useState, useEffect } from 'react';
import { CelestialObject } from './types';
import { CELESTIAL_OBJECTS } from './data/celestialData';
import { GalaxyCanvas } from './components/GalaxyCanvas';
import { HUDHeader } from './components/HUDHeader';
import { HUDControls } from './components/HUDControls';
import { PlanetDossierModal } from './components/PlanetDossierModal';
import { soundEngine } from './utils/audioSynth';

export default function App() {
  const [selectedObject, setSelectedObject] = useState<CelestialObject | null>(CELESTIAL_OBJECTS[0]);
  const [dossierObject, setDossierObject] = useState<CelestialObject | null>(null);

  // 3D Viewport Controls State
  const [orbitSpeedMultiplier, setOrbitSpeedMultiplier] = useState<number>(1.0);
  const [showOrbits, setShowOrbits] = useState<boolean>(true);
  const [showGlow, setShowGlow] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showRaceAvatarsOnZoom, setShowRaceAvatarsOnZoom] = useState<boolean>(true);

  // Keyboard Navigation Support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when user is typing in search input
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;

      if (e.key === 'Escape') {
        if (dossierObject) {
          setDossierObject(null);
        }
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const index = parseInt(e.key, 10) - 1;
        if (CELESTIAL_OBJECTS[index]) {
          soundEngine.playSelectBeep();
          setSelectedObject(CELESTIAL_OBJECTS[index]);
        }
      } else if (e.key.toLowerCase() === 'f') {
        try {
          if (!document.fullscreenElement) {
            if (document.documentElement.requestFullscreen) {
              document.documentElement.requestFullscreen().catch(() => {});
            }
          } else {
            if (document.exitFullscreen) {
              document.exitFullscreen().catch(() => {});
            }
          }
        } catch {
          // Fullscreen policy in iframe fallback
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setOrbitSpeedMultiplier((prev) => (prev > 0 ? 0 : 1));
      } else if (e.key.toLowerCase() === 'm') {
        const nextMuted = !soundEngine.getMuted();
        soundEngine.setMuted(nextMuted);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dossierObject]);

  const handleSelectObject = (obj: CelestialObject) => {
    setSelectedObject(obj);
  };

  const handleOpenDossier = (obj: CelestialObject) => {
    setDossierObject(obj);
  };

  const handleResetView = () => {
    setSelectedObject(null);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black text-slate-100 font-rajdhani select-none">
      {/* 3D Scene Viewport */}
      <GalaxyCanvas
        selectedObject={selectedObject}
        onSelectObject={(obj) => {
          handleSelectObject(obj);
        }}
        orbitSpeedMultiplier={orbitSpeedMultiplier}
        showOrbits={showOrbits}
        showGlow={showGlow}
        showLabels={showLabels}
        showRaceAvatarsOnZoom={showRaceAvatarsOnZoom}
      />

      {/* Top HUD Header & Search */}
      <HUDHeader
        selectedObject={selectedObject}
        onSelectObject={handleSelectObject}
        onOpenDossier={handleOpenDossier}
      />

      {/* Bottom HUD Controls & Target Telemetry */}
      <HUDControls
        selectedObject={selectedObject}
        onOpenDossier={handleOpenDossier}
        orbitSpeedMultiplier={orbitSpeedMultiplier}
        setOrbitSpeedMultiplier={setOrbitSpeedMultiplier}
        showOrbits={showOrbits}
        setShowOrbits={setShowOrbits}
        showGlow={showGlow}
        setShowGlow={setShowGlow}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
        showRaceAvatarsOnZoom={showRaceAvatarsOnZoom}
        setShowRaceAvatarsOnZoom={setShowRaceAvatarsOnZoom}
        onResetView={handleResetView}
      />

      {/* Detailed Sci-Fi Glassmorphism Planet Dossier Modal */}
      {dossierObject && (
        <PlanetDossierModal
          object={dossierObject}
          onClose={() => setDossierObject(null)}
          onFlyTo={(obj) => {
            setSelectedObject(obj);
          }}
        />
      )}
    </main>
  );
}
