import * as THREE from 'three';

export interface SculptureBundle {
  root: THREE.Group;
  armillaryGroup: THREE.Group;
  outerRing: THREE.Mesh;
  midRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  coreCrystal: THREE.Mesh;
  coreCage: THREE.Group;
  atomGroup: THREE.Group;
  atomOrbitRings: THREE.Mesh[];
  prismGroup: THREE.Group;
  prismHalo: THREE.Mesh;
  helixGroup: THREE.Group;
  motesMesh: THREE.InstancedMesh;
  moteBaseTransforms: {
    x: number;
    y: number;
    z: number;
    scale: number;
    phase: number;
    speed: number;
    rotSpeed: number;
  }[];
  dispose: () => void;
}

function createBrushedMetalRoughnessTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 180 + Math.floor(Math.sin(y * 0.7) * 20 + ((y * 37) % 30));
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function createExtrudedBracketGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.14, -0.06);
  shape.lineTo(0.14, -0.06);
  shape.lineTo(0.09, 0.08);
  shape.lineTo(-0.09, 0.08);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function buildSpatialSculptures(isSoftwareGl: boolean): SculptureBundle {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const brushedTex = createBrushedMetalRoughnessTexture();
  textures.push(brushedTex);

  // Shared calibrated PBR materials (varying roughness >= 0.25 across adjacent parts)
  const goldMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E3B947'),
      metalness: 0.94,
      roughness: 0.18,
      roughnessMap: brushedTex,
      clearcoat: 0.65,
      clearcoatRoughness: 0.15,
      anisotropy: 0.75,
      envMapIntensity: 1.35,
    })
  );

  const champagneGoldMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F6D878'),
      metalness: 0.9,
      roughness: 0.26,
      clearcoat: 0.5,
      envMapIntensity: 1.25,
    })
  );

  const royalSapphireMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1B52D1'),
      metalness: 0.84,
      roughness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.3,
    })
  );

  const deepNavyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0E2554'),
      metalness: 0.55,
      roughness: 0.46,
      envMapIntensity: 1.1,
    })
  );

  const crystalCoreMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#9EC5FF'),
      metalness: 0.05,
      roughness: 0.06,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.58 : 1.0,
      ior: 1.66,
      thickness: 1.4,
      attenuationColor: new THREE.Color('#1649B8'),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.6,
    })
  );

  const pearlCeramicMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F7F9FF'),
      metalness: 0.08,
      roughness: 0.48,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.0,
    })
  );

  const root = new THREE.Group();

  // =========================================================================
  // 1. HERO COMPOSITE SCULPTURE: Kinetic Armillary / Academic Astrolabe
  // =========================================================================
  const armillaryGroup = new THREE.Group();

  const outerRingGeo = trackGeo(new THREE.TorusGeometry(2.15, 0.072, 24, 96));
  const outerRing = new THREE.Mesh(outerRingGeo, goldMat);

  // 24 Instanced precision degree notches around outer equatorial ring
  const notchGeo = trackGeo(new THREE.BoxGeometry(0.036, 0.16, 0.095));
  const notchInstanced = new THREE.InstancedMesh(notchGeo, deepNavyMat, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0);
    dummy.rotation.set(0, 0, angle + Math.PI / 2);
    const scaleBoost = i % 6 === 0 ? 1.35 : 0.85;
    dummy.scale.set(1, scaleBoost, 1);
    dummy.updateMatrix();
    notchInstanced.setMatrixAt(i, dummy.matrix);
  }
  notchInstanced.instanceMatrix.needsUpdate = true;
  notchInstanced.computeBoundingSphere();
  outerRing.add(notchInstanced);

  // 4 Extruded cardinal clamp brackets on outer ring
  const bracketGeo = trackGeo(createExtrudedBracketGeometry());
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const bracket = new THREE.Mesh(bracketGeo, champagneGoldMat);
    bracket.position.set(Math.cos(angle) * 2.16, Math.sin(angle) * 2.16, 0);
    bracket.rotation.z = angle + Math.PI / 2;
    outerRing.add(bracket);
  }

  // Mid Sapphire Meridian Gimbal Ring
  const midRingGeo = trackGeo(new THREE.TorusGeometry(1.68, 0.064, 22, 84));
  const midRing = new THREE.Mesh(midRingGeo, royalSapphireMat);
  midRing.rotation.set(Math.PI / 4, Math.PI / 6, 0);

  // Inner Champagne Gold Ring
  const innerRingGeo = trackGeo(new THREE.TorusGeometry(1.25, 0.048, 20, 72));
  const innerRing = new THREE.Mesh(innerRingGeo, champagneGoldMat);
  innerRing.rotation.set(-Math.PI / 5, Math.PI / 3, 0);

  // Pivot pins on inner ring
  const pinGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.24, 12));
  for (let i = 0; i < 2; i++) {
    const pin = new THREE.Mesh(pinGeo, deepNavyMat);
    pin.position.set(i === 0 ? 1.25 : -1.25, 0, 0);
    pin.rotation.z = Math.PI / 2;
    innerRing.add(pin);
  }

  // Central Faceted Optical Crystal & Gold Geodesic Cage
  const coreGeo = trackGeo(new THREE.IcosahedronGeometry(0.68, 0));
  const coreCrystal = new THREE.Mesh(coreGeo, crystalCoreMat);

  const coreCage = new THREE.Group();
  const cageCollarGeo = trackGeo(new THREE.TorusGeometry(0.84, 0.022, 12, 48));
  const collarA = new THREE.Mesh(cageCollarGeo, goldMat);
  const collarB = new THREE.Mesh(cageCollarGeo, goldMat);
  collarB.rotation.x = Math.PI / 2;
  const collarC = new THREE.Mesh(cageCollarGeo, royalSapphireMat);
  collarC.rotation.y = Math.PI / 2;
  const finialGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));
  const finialTop = new THREE.Mesh(finialGeo, champagneGoldMat);
  finialTop.position.set(0, 0.88, 0);
  const finialBot = new THREE.Mesh(finialGeo, champagneGoldMat);
  finialBot.position.set(0, -0.88, 0);
  coreCage.add(collarA, collarB, collarC, finialTop, finialBot);

  armillaryGroup.add(outerRing, midRing, innerRing, coreCrystal, coreCage);
  root.add(armillaryGroup);

  // =========================================================================
  // 2. SATELLITE ARTIFACT A: STEM Orbital Atom (Upper Left Depth)
  // =========================================================================
  const atomGroup = new THREE.Group();
  atomGroup.position.set(-4.3, 2.1, -2.4);

  const nucleusGeo = trackGeo(new THREE.IcosahedronGeometry(0.26, 1));
  const nucleus = new THREE.Mesh(nucleusGeo, goldMat);
  const nucleusInner = new THREE.Mesh(
    trackGeo(new THREE.SphereGeometry(0.18, 16, 16)),
    royalSapphireMat
  );
  nucleusInner.position.set(0.12, 0.09, 0.08);
  atomGroup.add(nucleus, nucleusInner);

  const atomOrbitRings: THREE.Mesh[] = [];
  const orbitRingGeo = trackGeo(new THREE.TorusGeometry(0.82, 0.02, 12, 56));
  const electronGeo = trackGeo(new THREE.SphereGeometry(0.075, 16, 16));
  const orbitRotations: [number, number, number][] = [
    [0.5, 0.2, 0],
    [-0.6, 0.8, 1.05],
    [0.2, -0.7, 2.1],
  ];
  orbitRotations.forEach(([rx, ry, rz], idx) => {
    const ring = new THREE.Mesh(
      orbitRingGeo,
      idx === 1 ? royalSapphireMat : champagneGoldMat
    );
    ring.rotation.set(rx, ry, rz);
    const electron = new THREE.Mesh(
      electronGeo,
      idx === 1 ? goldMat : royalSapphireMat
    );
    electron.position.set(0.82, 0, 0);
    ring.add(electron);
    atomOrbitRings.push(ring);
    atomGroup.add(ring);
  });
  root.add(atomGroup);

  // =========================================================================
  // 3. SATELLITE ARTIFACT B: Architectural Crest Prism (Lower Left Depth)
  // =========================================================================
  const prismGroup = new THREE.Group();
  prismGroup.position.set(-3.8, -2.1, -1.8);

  const baseProfile = [
    new THREE.Vector2(0.0, -0.35),
    new THREE.Vector2(0.42, -0.35),
    new THREE.Vector2(0.46, -0.22),
    new THREE.Vector2(0.32, -0.14),
    new THREE.Vector2(0.0, -0.14),
  ];
  const pedestalGeo = trackGeo(new THREE.LatheGeometry(baseProfile, 8));
  const pedestal = new THREE.Mesh(pedestalGeo, deepNavyMat);

  const obeliskGeo = trackGeo(new THREE.ConeGeometry(0.28, 0.95, 6));
  const obelisk = new THREE.Mesh(obeliskGeo, crystalCoreMat);
  obelisk.position.y = 0.34;

  const prismHaloGeo = trackGeo(new THREE.TorusGeometry(0.58, 0.025, 14, 48));
  const prismHalo = new THREE.Mesh(prismHaloGeo, goldMat);
  prismHalo.position.y = 0.28;
  prismHalo.rotation.x = Math.PI / 2.6;

  prismGroup.add(pedestal, obelisk, prismHalo);
  root.add(prismGroup);

  // =========================================================================
  // 4. SATELLITE ARTIFACT C: Sweeping Golden Ribbon Helix (Lower Right Depth)
  // =========================================================================
  const helixGroup = new THREE.Group();
  helixGroup.position.set(4.1, -2.2, -2.6);

  const curvePts: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const angle = t * Math.PI * 2.4;
    curvePts.push(
      new THREE.Vector3(
        Math.cos(angle) * 0.68,
        (t - 0.5) * 1.65,
        Math.sin(angle) * 0.68
      )
    );
  }
  const helixCurve = new THREE.CatmullRomCurve3(curvePts);
  const helixGeo = trackGeo(new THREE.TubeGeometry(helixCurve, 64, 0.055, 14, false));
  const helixMesh = new THREE.Mesh(helixGeo, goldMat);

  const beadGeo = trackGeo(new THREE.SphereGeometry(0.095, 16, 16));
  for (let i = 0; i < 4; i++) {
    const pt = helixCurve.getPoint(i / 3);
    const bead = new THREE.Mesh(
      beadGeo,
      i % 2 === 0 ? royalSapphireMat : pearlCeramicMat
    );
    bead.position.copy(pt);
    helixGroup.add(bead);
  }
  helixGroup.add(helixMesh);
  root.add(helixGroup);

  // =========================================================================
  // 5. INSTANCED DEPTH MICRO-FACETS (96 Chamfered Particles)
  // =========================================================================
  const MOTE_COUNT = 96;
  const moteGeo = trackGeo(new THREE.OctahedronGeometry(0.085, 0));
  const moteMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      metalness: 0.72,
      roughness: 0.24,
      clearcoat: 0.6,
      envMapIntensity: 1.2,
    })
  );
  const motesMesh = new THREE.InstancedMesh(moteGeo, moteMat, MOTE_COUNT);
  motesMesh.frustumCulled = false;

  const palette = [
    new THREE.Color('#D4AF37'),
    new THREE.Color('#FACC15'),
    new THREE.Color('#1649B8'),
    new THREE.Color('#93C5FD'),
    new THREE.Color('#0B1D42'),
  ];

  const moteBaseTransforms: SculptureBundle['moteBaseTransforms'] = [];
  for (let i = 0; i < MOTE_COUNT; i++) {
    // Deterministic Fibonacci / golden-angle spatial scatter (consistent across renders)
    const golden = i * 2.39996323;
    const radius = 2.4 + ((i * 17) % 100) * 0.075;
    const x = Math.cos(golden) * radius * 1.35;
    const y = (((i * 29) % 100) / 100 - 0.5) * 9.5;
    const z = -1.2 - ((i * 13) % 100) * 0.065;
    const scale = 0.45 + ((i * 7) % 10) * 0.09;

    moteBaseTransforms.push({
      x,
      y,
      z,
      scale,
      phase: i * 0.42,
      speed: 0.35 + (i % 5) * 0.12,
      rotSpeed: 0.4 + (i % 7) * 0.15,
    });

    dummy.position.set(x, y, z);
    dummy.rotation.set(i * 0.3, i * 0.5, 0);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    motesMesh.setMatrixAt(i, dummy.matrix);
    motesMesh.setColorAt(i, palette[i % palette.length]);
  }
  motesMesh.instanceMatrix.needsUpdate = true;
  if (motesMesh.instanceColor) motesMesh.instanceColor.needsUpdate = true;
  motesMesh.computeBoundingSphere();
  root.add(motesMesh);

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    root,
    armillaryGroup,
    outerRing,
    midRing,
    innerRing,
    coreCrystal,
    coreCage,
    atomGroup,
    atomOrbitRings,
    prismGroup,
    prismHalo,
    helixGroup,
    motesMesh,
    moteBaseTransforms,
    dispose,
  };
}
