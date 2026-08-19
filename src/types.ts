export interface KnownRepresentative {
  name: string;
  role: string;
  location?: string;
  specialization?: string;
  notes?: string;
}

export interface AlienRace {
  name: string;
  type: string;
  description: string;
  image: string; // SVG or data URL avatar
  traits: string[];
  techLevel?: string;
}

export interface CelestialObject {
  id: string;
  name: string;
  russianName: string;
  type: 'planet' | 'base' | 'satellite';
  constellation: string;
  distanceFromEarth: string;
  distanceLightYears?: number;
  alliance: string;
  status: string;
  specialFeatures: string[];
  race: AlienRace;
  representative: KnownRepresentative;
  historicalRole?: string;
  characteristics?: string;
  architecture?: string;
  contingent?: string;
  bases?: string[];
  activities?: string;
  
  // 3D Render parameters
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  color: string;
  emissiveColor: string;
  glowColor: string;
  hasAtmosphere: boolean;
  atmosphereColor?: string;
  hasRings?: boolean;
  ringInnerRadius?: number;
  ringOuterRadius?: number;
  ringColor?: string;
  texturePattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base';
  rotationSpeed: number;
  tiltAngle: number;
  isSubsurfaceBase?: boolean;
  parentObjectId?: string;
}

export interface CameraTarget {
  x: number;
  y: number;
  z: number;
  lookAtX: number;
  lookAtY: number;
  lookAtZ: number;
}
