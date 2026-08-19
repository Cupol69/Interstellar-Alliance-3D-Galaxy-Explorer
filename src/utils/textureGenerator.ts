import * as THREE from 'three';

// Procedural Multi-Layer Realistic NASA/SolarSystemScope Style Texture Generator for Three.js
export class TextureGenerator {
  /**
   * Generates a deep cosmos starry skybox texture with the Milky Way and nebulae.
   */
  static createStarfieldTexture(width = 2048, height = 1024): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    // Deep cosmic space background
    const bgGradient = ctx.createLinearGradient(0, 0, width, height);
    bgGradient.addColorStop(0, '#010207');
    bgGradient.addColorStop(0.3, '#030412');
    bgGradient.addColorStop(0.7, '#070520');
    bgGradient.addColorStop(1, '#01010a');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // Milky Way galaxy band across the horizon
    const mwGrad = ctx.createLinearGradient(0, height * 0.2, width, height * 0.8);
    mwGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    mwGrad.addColorStop(0.3, 'rgba(30, 27, 75, 0.15)');
    mwGrad.addColorStop(0.5, 'rgba(76, 29, 149, 0.22)');
    mwGrad.addColorStop(0.55, 'rgba(0, 240, 255, 0.12)');
    mwGrad.addColorStop(0.7, 'rgba(255, 0, 128, 0.14)');
    mwGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = mwGrad;
    ctx.fillRect(0, 0, width, height);

    // High-density cosmic nebulae clouds
    const nebulaColors = [
      'rgba(0, 240, 255, 0.16)',
      'rgba(255, 0, 128, 0.15)',
      'rgba(147, 51, 234, 0.18)',
      'rgba(59, 130, 246, 0.15)',
      'rgba(245, 158, 11, 0.10)',
    ];

    for (let i = 0; i < 28; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = 180 + Math.random() * 450;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const color = nebulaColors[i % nebulaColors.length];
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.4, color.replace(/[\d.]+\)$/g, '0.04)'));
      gradient.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // High-density astronomical star field
    const starColors = ['#ffffff', '#e0f2fe', '#bae6fd', '#fef08a', '#fbcfe8', '#fed7aa'];
    const starCount = 5000;

    for (let i = 0; i < starCount; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() < 0.94 ? Math.random() * 1.2 : Math.random() * 2.6 + 1.2;
      const color = starColors[Math.floor(Math.random() * starColors.length)];

      ctx.fillStyle = color;
      ctx.globalAlpha = Math.random() * 0.85 + 0.15;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Major stars get a diffraction spike and glow
      if (radius > 2.2) {
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius * 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = color;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(x - radius * 4, y);
        ctx.lineTo(x + radius * 4, y);
        ctx.moveTo(x, y - radius * 4);
        ctx.lineTo(x, y + radius * 4);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1.0;

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates planetary surface textures (Albedo / Diffuse map).
   */
  static createPlanetTexture(
    pattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base',
    width = 1024,
    height = 512
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    if (pattern === 'terrestrial') {
      // Planet Esler: Deep oceans, realistic continental shelves, lush biomes
      ctx.fillStyle = '#0b1d3a';
      ctx.fillRect(0, 0, width, height);

      // Ocean trenches
      ctx.fillStyle = '#061329';
      for (let i = 0; i < 22; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 70 + Math.random() * 160;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Continental Landmasses
      ctx.fillStyle = '#1e3a8a';
      for (let i = 0; i < 30; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 60 + Math.random() * 120;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Green & Emerald Biomes
      ctx.fillStyle = '#065f46';
      for (let i = 0; i < 40; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 30 + Math.random() * 75;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Mountain Ridges & Highland Plateaus
      ctx.fillStyle = '#92400e';
      for (let i = 0; i < 22; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 15 + Math.random() * 35;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Polar Ice Caps
      const polarGradTop = ctx.createLinearGradient(0, 0, 0, height * 0.16);
      polarGradTop.addColorStop(0, '#f8fafc');
      polarGradTop.addColorStop(1, 'rgba(248, 250, 252, 0)');
      ctx.fillStyle = polarGradTop;
      ctx.fillRect(0, 0, width, height * 0.16);

      const polarGradBot = ctx.createLinearGradient(0, height * 0.84, 0, height);
      polarGradBot.addColorStop(0, 'rgba(248, 250, 252, 0)');
      polarGradBot.addColorStop(1, '#f8fafc');
      ctx.fillStyle = polarGradBot;
      ctx.fillRect(0, height * 0.84, width, height * 0.16);
    } else if (pattern === 'aquatic') {
      // Planet Disnit: Deep cyan & emerald marine layers
      const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
      oceanGrad.addColorStop(0, '#042f2e');
      oceanGrad.addColorStop(0.5, '#0f766e');
      oceanGrad.addColorStop(1, '#042f2e');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, width, height);

      // Deep abyss trenches
      ctx.fillStyle = '#021817';
      for (let i = 0; i < 28; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 80 + Math.random() * 110, 35 + Math.random() * 50, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bioluminescent Shallows & Coral Atolls
      ctx.fillStyle = '#14b8a6';
      for (let i = 0; i < 45; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 20 + Math.random() * 50, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'desert_tech') {
      // Planet Tumesout: Amber desert dunes & canyon systems
      const desertGrad = ctx.createLinearGradient(0, 0, 0, height);
      desertGrad.addColorStop(0, '#78350f');
      desertGrad.addColorStop(0.3, '#d97706');
      desertGrad.addColorStop(0.7, '#b45309');
      desertGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = desertGrad;
      ctx.fillRect(0, 0, width, height);

      // Rocky plateaus
      ctx.fillStyle = '#92400e';
      for (let i = 0; i < 35; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 35 + Math.random() * 85, 0, Math.PI * 2);
        ctx.fill();
      }

      // Golden sand seas
      ctx.fillStyle = '#f59e0b';
      for (let i = 0; i < 40; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 20 + Math.random() * 55, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'crystal_ethereal') {
      // Planet Burkhad: Deep purple & magenta crystalline formations
      const crystalGrad = ctx.createLinearGradient(0, 0, width, height);
      crystalGrad.addColorStop(0, '#3b0764');
      crystalGrad.addColorStop(0.35, '#701a75');
      crystalGrad.addColorStop(0.7, '#be185d');
      crystalGrad.addColorStop(1, '#3b0764');
      ctx.fillStyle = crystalGrad;
      ctx.fillRect(0, 0, width, height);

      // Crystalline veins
      ctx.fillStyle = '#831843';
      for (let i = 0; i < 35; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 30 + Math.random() * 75, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing pink spires
      ctx.fillStyle = '#f43f5e';
      for (let i = 0; i < 45; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 14 + Math.random() * 36, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'lunar_base') {
      // Base #18 / Moon: Realistic lunar regolith craters & base complex
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, width, height);

      // Maria (dark basalt plains)
      ctx.fillStyle = '#1e293b';
      for (let i = 0; i < 18; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 70 + Math.random() * 120, 45 + Math.random() * 75, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }

      // Impact Craters
      for (let i = 0; i < 160; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 3 + Math.random() * 26;

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Base 18 Surface Facilities
      const bx = width * 0.5;
      const by = height * 0.5;
      ctx.fillStyle = '#022c22';
      ctx.beginPath();
      ctx.arc(bx, by, 32, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates a Realistic Tangent-Space Normal Map (RGB vectors: R=X, G=Y, B=Z).
   */
  static createPlanetNormalMap(
    pattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base',
    width = 1024,
    height = 512
  ): THREE.CanvasTexture {
    // 1. Create elevation grayscale map in memory
    const canvasH = document.createElement('canvas');
    canvasH.width = width;
    canvasH.height = height;
    const ctxH = canvasH.getContext('2d');
    if (!ctxH) return new THREE.CanvasTexture(canvasH);

    ctxH.fillStyle = '#808080';
    ctxH.fillRect(0, 0, width, height);

    if (pattern === 'terrestrial') {
      ctxH.fillStyle = '#202020';
      ctxH.fillRect(0, 0, width, height);

      ctxH.fillStyle = '#b0b0b0';
      for (let i = 0; i < 30; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctxH.beginPath();
        ctxH.arc(cx, cy, 60 + Math.random() * 120, 0, Math.PI * 2);
        ctxH.fill();
      }

      ctxH.fillStyle = '#ffffff';
      for (let i = 0; i < 35; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctxH.beginPath();
        ctxH.arc(cx, cy, 15 + Math.random() * 35, 0, Math.PI * 2);
        ctxH.fill();
      }
    } else if (pattern === 'lunar_base') {
      for (let i = 0; i < 180; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 4 + Math.random() * 28;

        ctxH.strokeStyle = '#ffffff';
        ctxH.lineWidth = 3;
        ctxH.beginPath();
        ctxH.arc(cx, cy, r, 0, Math.PI * 2);
        ctxH.stroke();

        ctxH.fillStyle = '#101010';
        ctxH.beginPath();
        ctxH.arc(cx, cy, r * 0.75, 0, Math.PI * 2);
        ctxH.fill();
      }
    } else {
      for (let i = 0; i < 60; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 25 + Math.random() * 90;
        const v = Math.floor(Math.random() * 255);
        ctxH.fillStyle = `rgb(${v},${v},${v})`;
        ctxH.beginPath();
        ctxH.arc(cx, cy, r, 0, Math.PI * 2);
        ctxH.fill();
      }
    }

    const imgData = ctxH.getImageData(0, 0, width, height);
    const data = imgData.data;

    // 2. Convert Height to Tangent-Space Normal Map (RGB)
    const normCanvas = document.createElement('canvas');
    normCanvas.width = width;
    normCanvas.height = height;
    const normCtx = normCanvas.getContext('2d');
    if (!normCtx) return new THREE.CanvasTexture(normCanvas);

    const normImgData = normCtx.createImageData(width, height);
    const normData = normImgData.data;
    const strength = 3.5;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const xLeft = (x - 1 + width) % width;
        const xRight = (x + 1) % width;
        const yUp = (y - 1 + height) % height;
        const yDown = (y + 1) % height;

        const hL = data[(y * width + xLeft) * 4] / 255.0;
        const hR = data[(y * width + xRight) * 4] / 255.0;
        const hU = data[(yUp * width + x) * 4] / 255.0;
        const hD = data[(yDown * width + x) * 4] / 255.0;

        const dx = (hL - hR) * strength;
        const dy = (hU - hD) * strength;
        const dz = 1.0;

        const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const nx = dx / len;
        const ny = dy / len;
        const nz = dz / len;

        const idx = (y * width + x) * 4;
        normData[idx] = Math.floor(((nx + 1) / 2) * 255);
        normData[idx + 1] = Math.floor(((ny + 1) / 2) * 255);
        normData[idx + 2] = Math.floor(((nz + 1) / 2) * 255);
        normData[idx + 3] = 255;
      }
    }

    normCtx.putImageData(normImgData, 0, 0);
    const texture = new THREE.CanvasTexture(normCanvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates a Topographic Bump Map.
   */
  static createPlanetBumpMap(
    pattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base',
    width = 1024,
    height = 512
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    ctx.fillStyle = '#333333';
    ctx.fillRect(0, 0, width, height);

    if (pattern === 'terrestrial') {
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#888888';
      for (let i = 0; i < 30; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 60 + Math.random() * 120, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 35; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 12 + Math.random() * 35, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'lunar_base') {
      ctx.fillStyle = '#666666';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < 160; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 4 + Math.random() * 30;

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      for (let i = 0; i < 55; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        const r = 25 + Math.random() * 85;
        const gray = Math.floor(Math.random() * 255);
        ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates a Specular / Roughness Map (distinguishes smooth water/ice from rough bedrock).
   */
  static createPlanetSpecularMap(
    pattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base',
    width = 1024,
    height = 512
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    if (pattern === 'terrestrial') {
      // Oceans: highly reflective
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Continents: matte
      ctx.fillStyle = '#151515';
      for (let i = 0; i < 30; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 60 + Math.random() * 120, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'aquatic') {
      ctx.fillStyle = '#f0f0f0';
      ctx.fillRect(0, 0, width, height);
    } else {
      ctx.fillStyle = '#222222';
      ctx.fillRect(0, 0, width, height);

      if (pattern === 'crystal_ethereal') {
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 65; i++) {
          const cx = Math.random() * width;
          const cy = Math.random() * height;
          ctx.beginPath();
          ctx.arc(cx, cy, 5 + Math.random() * 18, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates a Night / Emissive Map (Glows under BloomPass: Cities, base reactors).
   */
  static createPlanetEmissiveMap(
    pattern: 'terrestrial' | 'aquatic' | 'desert_tech' | 'crystal_ethereal' | 'lunar_base',
    colorHex: string,
    width = 1024,
    height = 512
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    if (pattern === 'terrestrial') {
      // Continental city clusters and transport networks
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 10;
      for (let i = 0; i < 32; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(startX + (Math.random() - 0.5) * 150, startY + (Math.random() - 0.5) * 90);
        ctx.stroke();
      }

      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 350; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        ctx.fillRect(x, y, 2, 2);
      }
    } else if (pattern === 'aquatic') {
      ctx.strokeStyle = '#00ffc4';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#00ffc4';
      ctx.shadowBlur = 8;
      for (let i = 0; i < 25; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 4 + Math.random() * 9, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (pattern === 'desert_tech') {
      ctx.strokeStyle = '#ffbe0b';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#ffbe0b';
      ctx.shadowBlur = 12;
      for (let i = 0; i < 20; i++) {
        const startX = Math.random() * width;
        ctx.beginPath();
        ctx.moveTo(startX, 0);
        ctx.bezierCurveTo(startX + 90, height * 0.3, startX - 90, height * 0.7, startX + 50, height);
        ctx.stroke();
      }
    } else if (pattern === 'crystal_ethereal') {
      ctx.fillStyle = '#ff007f';
      ctx.shadowColor = '#ff007f';
      ctx.shadowBlur = 14;
      for (let i = 0; i < 55; i++) {
        const cx = Math.random() * width;
        const cy = Math.random() * height;
        ctx.beginPath();
        ctx.arc(cx, cy, 4 + Math.random() * 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'lunar_base') {
      const bx = width * 0.5;
      const by = height * 0.5;
      ctx.fillStyle = '#00ff88';
      ctx.shadowColor = '#00ff88';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(bx, by, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(bx + Math.cos(ang) * 20, by + Math.sin(ang) * 20);
        ctx.lineTo(bx + Math.cos(ang) * 60, by + Math.sin(ang) * 60);
        ctx.stroke();
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Generates a Cloud Layer Texture with alpha channel transparency.
   */
  static createPlanetCloudMap(width = 1024, height = 512): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    ctx.clearRect(0, 0, width, height);

    // Wispy atmospheric clouds
    ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
    for (let i = 0; i < 45; i++) {
      const cx = Math.random() * width;
      const cy = Math.random() * height;
      const rx = 65 + Math.random() * 130;
      const ry = 16 + Math.random() * 38;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, (Math.random() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cyclonic vortices
    for (let s = 0; s < 7; s++) {
      const sx = Math.random() * width;
      const sy = Math.random() * height;
      const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, 65);
      grad.addColorStop(0, 'rgba(255,255,255,0.8)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.35)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, 65, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }

  /**
   * Safe hex to rgba conversion helper.
   */
  static hexToRgba(hex: string, alpha: number): string {
    try {
      const cleaned = hex.replace('#', '').trim();
      if (cleaned.length === 3) {
        const r = parseInt(cleaned[0] + cleaned[0], 16);
        const g = parseInt(cleaned[1] + cleaned[1], 16);
        const b = parseInt(cleaned[2] + cleaned[2], 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
      if (cleaned.length === 6) {
        const r = parseInt(cleaned.substring(0, 2), 16);
        const g = parseInt(cleaned.substring(2, 4), 16);
        const b = parseInt(cleaned.substring(4, 6), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
    } catch {
      // fallback
    }
    return `rgba(0, 240, 255, ${alpha})`;
  }

  /**
   * Generates planetary ring texture.
   */
  static createRingTexture(baseColor = '#00f0ff'): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.12, TextureGenerator.hexToRgba(baseColor, 0.18));
    grad.addColorStop(0.35, baseColor);
    grad.addColorStop(0.55, 'rgba(255,255,255,0.92)');
    grad.addColorStop(0.75, baseColor);
    grad.addColorStop(0.9, TextureGenerator.hexToRgba(baseColor, 0.25));
    grad.addColorStop(1, 'rgba(0,0,0,0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 64);

    // Cassini divisions and fine ring bands
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(160, 0, 18, 64);
    ctx.fillRect(260, 0, 10, 64);
    ctx.fillRect(350, 0, 14, 64);

    return new THREE.CanvasTexture(canvas);
  }

  /**
   * Generates star corona / solar flare sprite texture.
   */
  static createStarCoronaTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new THREE.CanvasTexture(canvas);

    const center = 256;

    const radialGrad = ctx.createRadialGradient(center, center, 0, center, center, 256);
    radialGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    radialGrad.addColorStop(0.15, 'rgba(0, 240, 255, 0.95)');
    radialGrad.addColorStop(0.35, 'rgba(255, 0, 128, 0.7)');
    radialGrad.addColorStop(0.65, 'rgba(139, 92, 246, 0.3)');
    radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = radialGrad;
    ctx.beginPath();
    ctx.arc(center, center, 256, 0, Math.PI * 2);
    ctx.fill();

    // 8-Pointed Solar Flare Laser Rays
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 250 : 180;
      ctx.lineWidth = i % 2 === 0 ? 3.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(center + Math.cos(angle) * len, center + Math.sin(angle) * len);
      ctx.stroke();
    }

    return new THREE.CanvasTexture(canvas);
  }
}
