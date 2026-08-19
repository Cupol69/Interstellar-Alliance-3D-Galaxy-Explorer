import React, { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutlinePass } from 'three/examples/jsm/postprocessing/OutlinePass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CelestialObject } from '../types';
import { CELESTIAL_OBJECTS } from '../data/celestialData';
import { TextureGenerator } from '../utils/textureGenerator';
import { createAtmosphereMaterial } from '../utils/shaders';
import { soundEngine } from '../utils/audioSynth';

interface GalaxyCanvasProps {
  selectedObject: CelestialObject | null;
  onSelectObject: (obj: CelestialObject) => void;
  orbitSpeedMultiplier: number;
  showOrbits: boolean;
  showGlow: boolean;
  showLabels: boolean;
  showRaceAvatarsOnZoom: boolean;
}

interface PlanetMeshEntry {
  data: CelestialObject;
  orbitGroup: THREE.Group;
  planetMesh: THREE.Mesh;
  cloudMesh?: THREE.Mesh;
  atmosphereMesh?: THREE.Mesh;
  ringMesh?: THREE.Mesh;
  orbitLine?: THREE.LineLoop;
  avatarSprite?: THREE.Sprite;
  currentAngle: number;
}

export const GalaxyCanvas: React.FC<GalaxyCanvasProps> = ({
  selectedObject,
  onSelectObject,
  orbitSpeedMultiplier,
  showOrbits,
  showGlow,
  showLabels,
  showRaceAvatarsOnZoom,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const planetEntriesRef = useRef<PlanetMeshEntry[]>([]);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const composerRef = useRef<EffectComposer | null>(null);
  const outlinePassRef = useRef<OutlinePass | null>(null);
  const bloomPassRef = useRef<UnrealBloomPass | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const coronaSpriteRef = useRef<THREE.Sprite | null>(null);
  const flareSpriteRef = useRef<THREE.Sprite | null>(null);
  const cyberCoreMeshRef = useRef<THREE.Mesh | null>(null);

  // Target camera animation state
  const isAnimatingCameraRef = useRef(false);
  const targetCamPosRef = useRef(new THREE.Vector3());
  const targetLookAtRef = useRef(new THREE.Vector3());

  // Ref map for direct high-performance 60fps HUD label positioning without React render churn
  const labelDomsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const zoomTextRef = useRef<HTMLSpanElement | null>(null);
  const zoomBadgeRef = useRef<HTMLSpanElement | null>(null);

  // Hover state
  const hoveredObjIdRef = useRef<string | null>(null);

  // Ref store for reactive props in animation loop
  const propsRef = useRef({
    selectedObject,
    orbitSpeedMultiplier,
    showOrbits,
    showGlow,
    showLabels,
    showRaceAvatarsOnZoom,
  });

  useEffect(() => {
    propsRef.current = {
      selectedObject,
      orbitSpeedMultiplier,
      showOrbits,
      showGlow,
      showLabels,
      showRaceAvatarsOnZoom,
    };
  }, [selectedObject, orbitSpeedMultiplier, showOrbits, showGlow, showLabels, showRaceAvatarsOnZoom]);

  // Update OutlinePass target on selected object change
  useEffect(() => {
    if (!outlinePassRef.current) return;
    if (selectedObject) {
      const entry = planetEntriesRef.current.find((p) => p.data.id === selectedObject.id);
      if (entry) {
        outlinePassRef.current.selectedObjects = [entry.planetMesh];
        outlinePassRef.current.visibleEdgeColor.set(0xffffff); // Crisp white outline per reference
        outlinePassRef.current.hiddenEdgeColor.set(selectedObject.glowColor || 0x00f0ff);
      }
    } else {
      outlinePassRef.current.selectedObjects = [];
    }
  }, [selectedObject]);

  // Initialize Three.js Scene & Post-processing
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene with Deep Space Atmosphere
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02040c, 0.0012);
    sceneRef.current = scene;

    // 2. Perspective Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 2500);
    camera.position.set(0, 56, 110);
    cameraRef.current = camera;

    // 3. WebGLRenderer with Soft Shadows and ACES Filmic Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Enable High-Fidelity Shadow Maps
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Post-Processing Pipeline (EffectComposer + RenderPass + OutlinePass + UnrealBloomPass + OutputPass)
    const composer = new EffectComposer(renderer);
    composerRef.current = composer;

    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    // OutlinePass for planetary selection / hover glow (crisp white highlight per Solar-System-3D reference)
    const outlinePass = new OutlinePass(
      new THREE.Vector2(width, height),
      scene,
      camera
    );
    outlinePass.edgeStrength = 4.5;
    outlinePass.edgeGlow = 1.4;
    outlinePass.edgeThickness = 2.8;
    outlinePass.pulsePeriod = 2.2;
    outlinePass.visibleEdgeColor.set(0xffffff); // White outline
    outlinePass.hiddenEdgeColor.set(0x00f0ff);
    composer.addPass(outlinePass);
    outlinePassRef.current = outlinePass;

    // UnrealBloomPass for star emission, atmospheric rim, and night-lights
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      1.25, // strength
      0.55, // radius
      0.16  // threshold
    );
    composer.addPass(bloomPass);
    bloomPassRef.current = bloomPass;

    // OutputPass for color space accuracy
    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    // 5. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 550;
    controls.minDistance = 3;
    controls.maxPolarAngle = Math.PI / 2 + 0.18;
    controlsRef.current = controls;

    // 6. NASA Deep Cosmos Skybox Sphere (Viewed from Inside with BackSide)
    const skyGeo = new THREE.SphereGeometry(850, 60, 60);
    const starfieldTexture = TextureGenerator.createStarfieldTexture(2048, 1024);
    const skyMat = new THREE.MeshBasicMaterial({
      map: starfieldTexture,
      side: THREE.BackSide,
    });
    const skySphere = new THREE.Mesh(skyGeo, skyMat);
    scene.add(skySphere);

    // 7. Holographic Cyber Grid Horizon Plane (Synthwave Grid)
    const gridHelper = new THREE.GridHelper(280, 56, 0x00f0ff, 0x1e1b4b);
    gridHelper.position.y = -22;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.22;
    scene.add(gridHelper);

    // 8. Realistic Lighting & Shadow System (Central Star DirectionalLight + PointLight)
    const ambientLight = new THREE.AmbientLight(0x0a1026, 0.65);
    scene.add(ambientLight);

    // Point Light from Central Star (illuminates all planets from 0,0,0)
    const starPointLight = new THREE.PointLight(0xffffff, 4.5, 600, 0.35);
    starPointLight.position.set(0, 0, 0);
    starPointLight.castShadow = true;
    starPointLight.shadow.mapSize.width = 2048;
    starPointLight.shadow.mapSize.height = 2048;
    starPointLight.shadow.bias = -0.0005;
    scene.add(starPointLight);

    // Directional Light as star ray illuminator for shadow casting
    const starDirLight = new THREE.DirectionalLight(0xfff5ea, 1.8);
    starDirLight.position.set(0, 0, 0);
    starDirLight.castShadow = true;
    starDirLight.shadow.mapSize.width = 2048;
    starDirLight.shadow.mapSize.height = 2048;
    starDirLight.shadow.camera.near = 0.5;
    starDirLight.shadow.camera.far = 400;
    scene.add(starDirLight);

    // Soft Rim Light for visual depth
    const magentaRimLight = new THREE.DirectionalLight(0xff007f, 0.8);
    magentaRimLight.position.set(60, 45, 80);
    scene.add(magentaRimLight);

    // 9. Central Star / Cyber Solar Core
    const sunGeo = new THREE.SphereGeometry(5.4, 48, 48);
    const sunMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sunMesh);

    // Digital Wireframe Core Cage
    const wireframeGeo = new THREE.IcosahedronGeometry(5.8, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
    scene.add(wireframeMesh);
    cyberCoreMeshRef.current = wireframeMesh;

    // Cyber Corona / Lens flare sprites
    const coronaTexture = TextureGenerator.createStarCoronaTexture();
    const coronaMat = new THREE.SpriteMaterial({
      map: coronaTexture,
      color: 0x00f0ff,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.95,
    });
    const coronaSprite = new THREE.Sprite(coronaMat);
    coronaSprite.scale.set(44, 44, 1);
    scene.add(coronaSprite);
    coronaSpriteRef.current = coronaSprite;

    const flareMat = new THREE.SpriteMaterial({
      map: coronaTexture,
      color: 0xff007f,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.45,
    });
    const flareSprite = new THREE.Sprite(flareMat);
    flareSprite.scale.set(82, 82, 1);
    scene.add(flareSprite);
    flareSpriteRef.current = flareSprite;

    // 10. Cybernetic Data Particles
    const dustCount = 950;
    const dustGeo = new THREE.BufferGeometry();
    const dustPositions = new Float32Array(dustCount * 3);
    const dustColors = new Float32Array(dustCount * 3);

    const cyberParticlePalette = [
      new THREE.Color(0x00f0ff),
      new THREE.Color(0xff007f),
      new THREE.Color(0xffbe0b),
      new THREE.Color(0x00ff88),
      new THREE.Color(0xc084fc),
    ];

    for (let i = 0; i < dustCount; i++) {
      const radius = 16 + Math.random() * 90;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 8;

      dustPositions[i * 3] = Math.cos(angle) * radius;
      dustPositions[i * 3 + 1] = y;
      dustPositions[i * 3 + 2] = Math.sin(angle) * radius;

      const c = cyberParticlePalette[Math.floor(Math.random() * cyberParticlePalette.length)];
      dustColors[i * 3] = c.r;
      dustColors[i * 3 + 1] = c.g;
      dustColors[i * 3 + 2] = c.b;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 1.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);

    // 11. Generate Planets & Moon Base with High-Fidelity MeshStandardMaterial
    const entries: PlanetMeshEntry[] = [];

    CELESTIAL_OBJECTS.forEach((obj, idx) => {
      const orbitGroup = new THREE.Group();
      scene.add(orbitGroup);

      // Multi-layer physical textures (Albedo, Tangent Normal Map, Roughness/Specular, Emissive Night Lights)
      const diffuseMap = TextureGenerator.createPlanetTexture(obj.texturePattern);
      const normalMap = TextureGenerator.createPlanetNormalMap(obj.texturePattern);
      const roughnessMap = TextureGenerator.createPlanetSpecularMap(obj.texturePattern);
      const bumpMap = TextureGenerator.createPlanetBumpMap(obj.texturePattern);
      const emissiveMap = TextureGenerator.createPlanetEmissiveMap(obj.texturePattern, obj.emissiveColor);

      const sphereGeo = new THREE.SphereGeometry(obj.size, 48, 48);

      // MeshStandardMaterial with physical shading, castShadow and receiveShadow
      const sphereMat = new THREE.MeshStandardMaterial({
        map: diffuseMap,
        normalMap: normalMap,
        normalScale: new THREE.Vector2(1.2, 1.2),
        bumpMap: bumpMap,
        bumpScale: obj.type === 'base' ? 0.08 : 0.04,
        roughnessMap: roughnessMap,
        roughness: 0.52,
        metalness: 0.15,
        emissiveMap: emissiveMap,
        emissive: new THREE.Color(obj.emissiveColor),
        emissiveIntensity: 0.75,
      });

      const planetMesh = new THREE.Mesh(sphereGeo, sphereMat);
      planetMesh.castShadow = true;
      planetMesh.receiveShadow = true;
      planetMesh.rotation.z = obj.tiltAngle;
      planetMesh.userData = { planetData: obj };
      orbitGroup.add(planetMesh);

      // Cloud Layer (Dual-Mesh System with physical shading and transparency)
      let cloudMesh: THREE.Mesh | undefined;
      if (obj.hasAtmosphere && obj.type === 'planet') {
        const cloudGeo = new THREE.SphereGeometry(obj.size * 1.018, 44, 44);
        const cloudTexture = TextureGenerator.createPlanetCloudMap();
        const cloudMat = new THREE.MeshStandardMaterial({
          map: cloudTexture,
          transparent: true,
          opacity: 0.75,
          blending: THREE.NormalBlending,
          depthWrite: false,
          roughness: 0.9,
        });
        cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        cloudMesh.castShadow = true;
        planetMesh.add(cloudMesh);
      }

      // Atmosphere Fresnel Shader (threex.planets style Fresnel limb scattering)
      let atmosphereMesh: THREE.Mesh | undefined;
      if (obj.hasAtmosphere || obj.type === 'planet') {
        const atmoGeo = new THREE.SphereGeometry(obj.size * 1.15, 40, 40);
        const atmoMat = createAtmosphereMaterial(obj.glowColor, 0.8, 3.2, 1.5);
        atmosphereMesh = new THREE.Mesh(atmoGeo, atmoMat);
        planetMesh.add(atmosphereMesh);
      }

      // Planetary Rings (MeshStandardMaterial with double sided transparency)
      let ringMesh: THREE.Mesh | undefined;
      if (obj.hasRings && obj.ringInnerRadius && obj.ringOuterRadius) {
        const ringGeo = new THREE.RingGeometry(obj.ringInnerRadius, obj.ringOuterRadius, 64);
        const ringTexture = TextureGenerator.createRingTexture(obj.ringColor || '#00f0ff');
        const ringMat = new THREE.MeshStandardMaterial({
          map: ringTexture,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.88,
          roughness: 0.4,
          metalness: 0.2,
        });
        ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.receiveShadow = true;
        ringMesh.rotation.x = Math.PI / 2 + 0.15;
        planetMesh.add(ringMesh);
      }

      // Moon Base Beacon Rings (Neon Green Cyber Beacon around Base #18)
      if (obj.isSubsurfaceBase) {
        const beaconGeo = new THREE.RingGeometry(obj.size * 1.08, obj.size * 1.5, 36);
        const beaconMat = new THREE.MeshBasicMaterial({
          color: 0x00ff88,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
        });
        const beacon = new THREE.Mesh(beaconGeo, beaconMat);
        beacon.rotation.x = Math.PI / 2;
        planetMesh.add(beacon);
      }

      // Holographic Neon Orbital Line Loop
      const orbitPoints: THREE.Vector3[] = [];
      const segments = 128;
      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(Math.cos(theta) * obj.orbitRadius, 0, Math.sin(theta) * obj.orbitRadius));
      }
      const orbitLineGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
      const orbitLineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(obj.glowColor),
        transparent: true,
        opacity: 0.45,
      });
      const orbitLine = new THREE.LineLoop(orbitLineGeo, orbitLineMat);
      scene.add(orbitLine);

      // Race Avatar 3D Sprite (For Zoom > 2.5 seamless holographic morphing)
      let avatarSprite: THREE.Sprite | undefined;
      const avatarTexLoader = new THREE.TextureLoader();
      avatarTexLoader.load(
        obj.race.image,
        (avatarTex) => {
          avatarTex.colorSpace = THREE.SRGBColorSpace;
          const spriteMat = new THREE.SpriteMaterial({
            map: avatarTex,
            transparent: true,
            opacity: 0,
          });
          const sprite = new THREE.Sprite(spriteMat);
          sprite.scale.set(obj.size * 2.3, obj.size * 2.3, 1);
          sprite.position.set(0, obj.size * 1.9, 0);
          planetMesh.add(sprite);
          avatarSprite = sprite;
          if (entries[idx]) {
            entries[idx].avatarSprite = sprite;
          }
        },
        undefined,
        (err) => {
          console.warn(`Avatar texture load warning for ${obj.id}`, err);
        }
      );

      // Initial angle staggered
      const initialAngle = (idx / CELESTIAL_OBJECTS.length) * Math.PI * 2;
      planetMesh.position.set(
        Math.cos(initialAngle) * obj.orbitRadius,
        0,
        Math.sin(initialAngle) * obj.orbitRadius
      );

      entries.push({
        data: obj,
        orbitGroup,
        planetMesh,
        cloudMesh,
        atmosphereMesh,
        ringMesh,
        orbitLine,
        avatarSprite,
        currentAngle: initialAngle,
      });
    });

    planetEntriesRef.current = entries;

    // Raycasting & Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onPointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshesToTest = planetEntriesRef.current.map((p) => p.planetMesh);
      const intersects = raycaster.intersectObjects(meshesToTest, false);

      if (intersects.length > 0) {
        container.style.cursor = 'pointer';
        const hitData = intersects[0].object.userData.planetData as CelestialObject;
        hoveredObjIdRef.current = hitData.id;

        // If no object is currently locked, highlight hovered object with OutlinePass (Crisp white outline)
        if (!propsRef.current.selectedObject && outlinePassRef.current) {
          outlinePassRef.current.selectedObjects = [intersects[0].object as THREE.Mesh];
          outlinePassRef.current.visibleEdgeColor.set(0xffffff); // White outline
          outlinePassRef.current.hiddenEdgeColor.set(hitData.glowColor || 0x00f0ff);
        }
      } else {
        container.style.cursor = 'default';
        hoveredObjIdRef.current = null;
        if (!propsRef.current.selectedObject && outlinePassRef.current) {
          outlinePassRef.current.selectedObjects = [];
        }
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const meshesToTest = planetEntriesRef.current.map((p) => p.planetMesh);
      const intersects = raycaster.intersectObjects(meshesToTest, false);

      if (intersects.length > 0) {
        const hitData = intersects[0].object.userData.planetData as CelestialObject;
        soundEngine.playSelectBeep();
        onSelectObject(hitData);
      }
    };

    renderer.domElement.addEventListener('mousemove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);

    // Resize Handler
    const handleResize = () => {
      if (!container || !renderer || !camera || !composer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      if (outlinePassRef.current) {
        outlinePassRef.current.setSize(w, h);
      }
      if (bloomPassRef.current) {
        bloomPassRef.current.setSize(w, h);
      }
    };

    window.addEventListener('resize', handleResize);

    // 12. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Pulsate central star corona & wireframe cage
      if (coronaSpriteRef.current) {
        const pulse = 1 + Math.sin(elapsedTime * 2.8) * 0.1;
        coronaSpriteRef.current.scale.set(44 * pulse, 44 * pulse, 1);
        coronaSpriteRef.current.material.rotation += 0.0025;
      }
      if (flareSpriteRef.current) {
        const flarePulse = 1 + Math.cos(elapsedTime * 2.0) * 0.15;
        flareSpriteRef.current.scale.set(82 * flarePulse, 82 * flarePulse, 1);
        flareSpriteRef.current.material.rotation -= 0.0015;
      }
      if (cyberCoreMeshRef.current) {
        cyberCoreMeshRef.current.rotation.x += 0.008;
        cyberCoreMeshRef.current.rotation.y += 0.012;
      }

      // Rotate Cybernetic data dust
      dustParticles.rotation.y += 0.0006;

      const {
        selectedObject: currentSelected,
        orbitSpeedMultiplier: currentSpeed,
        showOrbits: currentShowOrbits,
        showGlow: currentShowGlow,
        showLabels: currentShowLabels,
        showRaceAvatarsOnZoom: currentShowAvatars,
      } = propsRef.current;

      // Update planets orbits and self-rotation
      planetEntriesRef.current.forEach((entry) => {
        // Dynamic visibility sync
        if (entry.orbitLine) {
          entry.orbitLine.visible = currentShowOrbits;
        }
        if (entry.atmosphereMesh) {
          entry.atmosphereMesh.visible = currentShowGlow;
        }

        // Orbit speed
        entry.currentAngle += entry.data.orbitSpeed * currentSpeed;
        entry.planetMesh.position.x = Math.cos(entry.currentAngle) * entry.data.orbitRadius;
        entry.planetMesh.position.z = Math.sin(entry.currentAngle) * entry.data.orbitRadius;

        // Self rotation
        entry.planetMesh.rotation.y += entry.data.rotationSpeed;

        // Independent Cloud Layer Rotation (Mimics Earth-like atmospheric wind dynamics)
        if (entry.cloudMesh) {
          entry.cloudMesh.rotation.y += entry.data.rotationSpeed * 1.35;
        }

        // Atmosphere Fresnel pulse
        if (entry.atmosphereMesh) {
          const atmoScale = 1.15 + Math.sin(elapsedTime * 2.0 + entry.data.size) * 0.02;
          entry.atmosphereMesh.scale.set(atmoScale, atmoScale, atmoScale);
        }

        // Avatar sprite visibility based on distance / zoom level
        if (entry.avatarSprite) {
          const distToCam = camera.position.distanceTo(entry.planetMesh.position);
          const isTarget = currentSelected?.id === entry.data.id;
          const zoomFactor = Math.max(0, (140 - distToCam) / 35);

          if (isTarget && currentShowAvatars && zoomFactor > 2.0) {
            entry.avatarSprite.material.opacity = Math.min(1, (zoomFactor - 2.0) * 1.5);
          } else {
            entry.avatarSprite.material.opacity = 0;
          }
        }
      });

      // Smooth Camera Fly-To Interpolation (Lerp)
      if (isAnimatingCameraRef.current) {
        camera.position.lerp(targetCamPosRef.current, 0.06);
        controls.target.lerp(targetLookAtRef.current, 0.06);

        if (camera.position.distanceTo(targetCamPosRef.current) < 0.4) {
          isAnimatingCameraRef.current = false;
        }
      }

      // If object is selected and tracking is active, follow object gently
      if (!isAnimatingCameraRef.current && currentSelected) {
        const targetEntry = planetEntriesRef.current.find((p) => p.data.id === currentSelected.id);
        if (targetEntry) {
          controls.target.copy(targetEntry.planetMesh.position);
        }
      }

      controls.update();

      // Zoom readout direct DOM update
      const dist = controls.getDistance ? controls.getDistance() : camera.position.length();
      const calculatedZoom = Math.max(0.5, Number((120 / Math.max(dist, 10)).toFixed(2)));
      if (zoomTextRef.current) {
        zoomTextRef.current.textContent = `${calculatedZoom}x`;
      }
      if (zoomBadgeRef.current) {
        zoomBadgeRef.current.style.display = calculatedZoom >= 2.5 ? 'inline-flex' : 'none';
      }

      // High performance 2D HUD Screen-space labels update directly on DOM nodes
      const curW = container.clientWidth || window.innerWidth;
      const curH = container.clientHeight || window.innerHeight;

      if (camera && curW > 0 && curH > 0) {
        planetEntriesRef.current.forEach((entry) => {
          const domEl = labelDomsRef.current[entry.data.id];
          if (!domEl) return;

          if (!currentShowLabels) {
            domEl.style.display = 'none';
            return;
          }

          const worldPos = new THREE.Vector3();
          entry.planetMesh.getWorldPosition(worldPos);

          const screenPos = worldPos.clone().project(camera);
          const isBehind = screenPos.z > 1;
          const x = ((screenPos.x + 1) * curW) / 2;
          const y = ((-screenPos.y + 1) * curH) / 2;

          const isInside = x > -60 && x < curW + 60 && y > -60 && y < curH + 60;

          if (!isBehind && isInside) {
            domEl.style.display = 'block';
            domEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -130%)`;
          } else {
            domEl.style.display = 'none';
          }
        });
      }

      // Render via Post-processing EffectComposer pipeline
      if (composerRef.current) {
        composerRef.current.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('mousemove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onSelectObject]);

  // Handle focus transition when selectedObject changes
  const flyToTarget = useCallback((targetObj: CelestialObject) => {
    const entry = planetEntriesRef.current.find((p) => p.data.id === targetObj.id);
    if (!entry || !cameraRef.current || !controlsRef.current) return;

    soundEngine.playFlyToWhoosh();

    const planetWorldPos = new THREE.Vector3();
    entry.planetMesh.getWorldPosition(planetWorldPos);

    targetLookAtRef.current.copy(planetWorldPos);

    const viewOffset = targetObj.type === 'base' ? 6.5 : targetObj.size * 3.8 + 4.5;
    const currentAngle = entry.currentAngle;

    targetCamPosRef.current.set(
      planetWorldPos.x + Math.cos(currentAngle + 0.4) * viewOffset,
      planetWorldPos.y + viewOffset * 0.45,
      planetWorldPos.z + Math.sin(currentAngle + 0.4) * viewOffset
    );

    isAnimatingCameraRef.current = true;
  }, []);

  useEffect(() => {
    if (selectedObject) {
      flyToTarget(selectedObject);
    }
  }, [selectedObject, flyToTarget]);

  return (
    <div className="relative w-full h-full select-none overflow-hidden bg-[#02040a]">
      {/* 3D WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* 2D HUD Screen-Space Interactive Object Labels */}
      <div
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
        style={{ display: showLabels ? 'block' : 'none' }}
      >
        {CELESTIAL_OBJECTS.map((obj) => {
          const isTarget = selectedObject?.id === obj.id;

          return (
            <div
              key={obj.id}
              ref={(el) => {
                labelDomsRef.current[obj.id] = el;
              }}
              style={{
                display: 'none',
                position: 'absolute',
                top: 0,
                left: 0,
                willChange: 'transform',
              }}
              className={`pointer-events-auto transition-transform duration-150 ${
                isTarget ? 'scale-110 z-20' : 'scale-100 opacity-90 hover:opacity-100'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playSelectBeep();
                onSelectObject(obj);
              }}
            >
              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-tech backdrop-blur-md cursor-pointer transition-all border shadow-lg ${
                  isTarget
                    ? 'bg-[#050b1d]/90 text-cyan-200 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.45)] ring-1 ring-cyan-400'
                    : 'bg-[#040814]/80 text-slate-300 border-cyan-900/50 hover:border-cyan-400/80 hover:text-white hover:shadow-[0_0_10px_rgba(0,240,255,0.25)]'
                }`}
              >
                <img
                  src={obj.race.image}
                  alt={obj.name}
                  className="w-4 h-4 rounded-full border border-cyan-400/60 object-cover shadow-[0_0_6px_rgba(0,240,255,0.5)]"
                />
                <span className="font-bold tracking-wider whitespace-nowrap">{obj.russianName}</span>
                {isTarget ? (
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff] animate-ping" />
                ) : (
                  <span className="text-[10px] text-cyan-400/70">{obj.type === 'base' ? '[BASE]' : '[PLANET]'}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Zoom & Telemetry Indicator in 3D Viewport (Cyberpunk HUD Terminal) */}
      <div className="absolute bottom-6 left-6 z-10 pointer-events-none hidden sm:flex flex-col gap-1 text-[11px] font-tech text-cyan-400 cyber-panel px-3.5 py-2.5 rounded border border-cyan-500/30">
        <div className="flex items-center gap-2.5">
          <span className="text-slate-400 tracking-wider">NAV // ZOOM:</span>
          <span ref={zoomTextRef} className="font-bold text-cyan-300 text-sm">
            1.0x
          </span>
          <span
            ref={zoomBadgeRef}
            style={{ display: 'none' }}
            className="bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded text-[10px] border border-pink-500/50 animate-pulse font-bold tracking-widest shadow-[0_0_8px_rgba(255,0,127,0.5)]"
          >
            HOLO-MORPH &gt;2.5x
          </span>
        </div>
        <div className="text-[10px] text-slate-400 flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_4px_#00ff88]" />
            SHADOWS &amp; PHYSICAL MATERIALS
          </span>
          <span>•</span>
          <span className="text-pink-400 font-semibold">SPEED: {orbitSpeedMultiplier.toFixed(1)}x</span>
        </div>
      </div>
    </div>
  );
};
