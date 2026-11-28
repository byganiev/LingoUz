import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Studio-Grade Procedural 3D Uzbek Mascot ("Sherik" the Lion wearing a traditional Uzbek Do'ppi)
 * Features:
 * - Golden fur head (SphereGeometry, roughness 0.35) with warm subsurface-style rim lighting
 * - Volumetric dual-tone puffy amber mane (organic circular ring of 14 sculpted spheres)
 * - Authentic Chust Uzbek Do'ppi (4-sided tapered velvet prism cap, gold/emerald silk trim & 4 white bodom motifs)
 * - Pixar/Memoji-grade multi-layered glossy eyes (sclera, warm amber iris, obsidian pupil, dual catchlights) + expressive eyebrows
 * - Sculpted snout, heart-button nose, philtrum smile, rosy cheek blushes, whiskers, ears with cream inner padding
 * - Compact upper torso with fluffy cream chest tuft & sculpted 3-toe lion cub paws
 * - Periodic blinking every 3.5s via eyeScaleY
 * - Strict clamped pointer tracking (±12° horizontal / 0.22 rad, ±7° vertical / 0.12 rad, lerp 0.045)
 * - Dynamic moods: idle, happy, celebrating, sad, speaking
 */
export default function Mascot3D({
  mood = 'idle',
  size = 180,
  className = '',
  interactive = true,
  onClick,
}) {
  const mountRef = useRef(null);
  const moodRef = useRef(mood);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL detection for lossless headless & CPU fallback pacing
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || size;
    const height = container.clientHeight || size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.02, 5.45);
    camera.lookAt(0, -0.04, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle Studio Environment Map for glossy eye & velvet Do'ppi reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    if ('environmentIntensity' in scene) {
      scene.environmentIntensity = 0.32;
    }
    pmremGenerator.dispose();

    // Balanced 3-Point Studio Lighting Rig (prevents washed-out yellow/cream highlights)
    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x1e293b, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    keyLight.position.set(3.2, 4.5, 4.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    fillLight.position.set(-3.6, 0.8, 2.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x34d399, 0.85);
    rimLight.position.set(0.0, 3.0, -3.5);
    scene.add(rimLight);

    // Root Character Group
    const sherikGroup = new THREE.Group();
    sherikGroup.position.y = 0.04;
    scene.add(sherikGroup);

    const headPivot = new THREE.Group();
    headPivot.position.y = 0.18;
    headPivot.scale.setScalar(0.92);
    sherikGroup.add(headPivot);

    // Crafted PBR Materials with controlled envMapIntensity for rich 3D volume
    const goldenFurMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.46,
      metalness: 0.04,
      envMapIntensity: 0.3,
    });
    const warmCheekFurMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.5,
      metalness: 0.03,
      envMapIntensity: 0.25,
    });
    const manePrimaryMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.58,
      metalness: 0.04,
      envMapIntensity: 0.25,
    });
    const maneSecondaryMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.64,
      metalness: 0.04,
      envMapIntensity: 0.22,
    });
    const creamMat = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      roughness: 0.44,
      metalness: 0.02,
      envMapIntensity: 0.28,
    });
    const innerEarCoralMat = new THREE.MeshStandardMaterial({
      color: 0xfda4af,
      roughness: 0.5,
      metalness: 0.02,
      envMapIntensity: 0.22,
    });
    const noseMat = new THREE.MeshStandardMaterial({
      color: 0x27120b,
      roughness: 0.18,
      metalness: 0.1,
      envMapIntensity: 0.6,
    });
    const tonguePinkMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      roughness: 0.35,
      metalness: 0.02,
      envMapIntensity: 0.25,
    });
    const cheekBlushMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.28,
    });
    const eyeScleraMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.15,
      metalness: 0.04,
      envMapIntensity: 0.5,
    });
    const eyeIrisMat = new THREE.MeshStandardMaterial({
      color: 0x78350f,
      roughness: 0.12,
      metalness: 0.15,
      envMapIntensity: 0.65,
    });
    const eyeDarkMat = new THREE.MeshStandardMaterial({
      color: 0x050811,
      roughness: 0.05,
      metalness: 0.25,
      envMapIntensity: 0.85,
    });
    const eyeSparkleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });
    const doppiVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.68,
      metalness: 0.08,
      envMapIntensity: 0.35,
    });
    const doppiEmbroideryMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.28,
      metalness: 0.12,
      envMapIntensity: 0.4,
    });
    const doppiTrimMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.32,
      metalness: 0.18,
      envMapIntensity: 0.45,
    });
    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.22,
      metalness: 0.65,
      envMapIntensity: 0.7,
    });
    const chapanCollarMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      roughness: 0.4,
      metalness: 0.14,
      envMapIntensity: 0.4,
    });

    // 1. Golden Fur Head (Sculpted with gentle cheek fullness)
    const headGeo = new THREE.SphereGeometry(0.9, 32, 32);
    const headMesh = new THREE.Mesh(headGeo, goldenFurMat);
    headMesh.scale.set(1.06, 0.96, 0.94);
    headPivot.add(headMesh);

    // Lower Cheek Jowls for Pixar-like Lion Cub Appeal
    const jowlGeo = new THREE.SphereGeometry(0.42, 20, 20);
    const leftJowl = new THREE.Mesh(jowlGeo, goldenFurMat);
    leftJowl.scale.set(1.04, 0.8, 0.86);
    leftJowl.position.set(-0.44, -0.18, 0.34);
    const rightJowl = new THREE.Mesh(jowlGeo, goldenFurMat);
    rightJowl.scale.set(1.04, 0.8, 0.86);
    rightJowl.position.set(0.44, -0.18, 0.34);
    headPivot.add(leftJowl, rightJowl);

    // 2. Volumetric Dual-Tone Puffy Mane (14 spheres framed cleanly around the head & behind the Do'ppi)
    const maneGroup = new THREE.Group();
    const maneCount = 14;
    const maneRadius = 1.02;
    const maneSphereGeo = new THREE.SphereGeometry(0.37, 20, 20);
    for (let i = 0; i < maneCount; i++) {
      const angle = (i / maneCount) * Math.PI * 2;
      const sinA = Math.sin(angle);
      const puffMat = i % 2 === 0 ? manePrimaryMat : maneSecondaryMat;
      const puff = new THREE.Mesh(maneSphereGeo, puffMat);
      const scaleMod = 0.95 + (i % 2) * 0.11;
      puff.scale.set(scaleMod * 1.04, scaleMod * 0.96, scaleMod * 0.9);
      // Push top-crown mane puffs slightly back so the Uzbek Do'ppi sits proudly in front without clipping
      const topCrownPushBack = sinA > 0.55 ? -0.16 * ((sinA - 0.55) / 0.45) : 0;
      const topCrownLowerY = sinA > 0.65 ? -0.07 * ((sinA - 0.65) / 0.35) : 0;
      puff.position.set(
        Math.cos(angle) * maneRadius,
        sinA * maneRadius * 0.93 + topCrownLowerY,
        -0.22 + (i % 2) * 0.03 + topCrownPushBack
      );
      puff.rotation.z = angle;
      maneGroup.add(puff);
    }
    headPivot.add(maneGroup);

    // 3. Rounded Lion Ears with Warm Coral-Pink Inner Cushions
    const earOuterGeo = new THREE.SphereGeometry(0.28, 18, 18);
    const earInnerGeo = new THREE.SphereGeometry(0.17, 16, 16);

    const leftEarGroup = new THREE.Group();
    leftEarGroup.position.set(-0.74, 0.72, 0.05);
    leftEarGroup.rotation.z = 0.14;
    const leftEarOuter = new THREE.Mesh(earOuterGeo, warmCheekFurMat);
    leftEarOuter.scale.set(1.02, 1.05, 0.52);
    const leftEarInner = new THREE.Mesh(earInnerGeo, innerEarCoralMat);
    leftEarInner.scale.set(1, 1.02, 0.45);
    leftEarInner.position.set(0, -0.02, 0.1);
    leftEarGroup.add(leftEarOuter, leftEarInner);
    headPivot.add(leftEarGroup);

    const rightEarGroup = new THREE.Group();
    rightEarGroup.position.set(0.74, 0.72, 0.05);
    rightEarGroup.rotation.z = -0.14;
    const rightEarOuter = new THREE.Mesh(earOuterGeo, warmCheekFurMat);
    rightEarOuter.scale.set(1.02, 1.05, 0.52);
    const rightEarInner = new THREE.Mesh(earInnerGeo, innerEarCoralMat);
    rightEarInner.scale.set(1, 1.02, 0.45);
    rightEarInner.position.set(0, -0.02, 0.1);
    rightEarGroup.add(rightEarOuter, rightEarInner);
    headPivot.add(rightEarGroup);

    // 4. Sculpted Snout, Muzzle Bridge, Heart-Button Nose, Happy Tongue Peek & Whiskers
    const snoutGroup = new THREE.Group();
    snoutGroup.position.set(0, -0.14, 0.78);

    // Subtle Muzzle Bridge connecting forehead to nose
    const noseBridge = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), creamMat);
    noseBridge.scale.set(0.92, 1.15, 0.65);
    noseBridge.position.set(0, 0.13, 0.02);

    const cheekGeo = new THREE.SphereGeometry(0.245, 20, 20);
    const leftCheek = new THREE.Mesh(cheekGeo, creamMat);
    leftCheek.scale.set(1.12, 0.88, 0.78);
    leftCheek.position.set(-0.16, -0.01, 0.04);

    const rightCheek = new THREE.Mesh(cheekGeo, creamMat);
    rightCheek.scale.set(1.12, 0.88, 0.78);
    rightCheek.position.set(0.16, -0.01, 0.04);

    const chinMesh = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), creamMat);
    chinMesh.scale.set(1.1, 0.74, 0.68);
    chinMesh.position.set(0, -0.15, 0.0);

    // Sculpted Heart/Triangle Lion Nose + Specular Nose Highlight
    const noseMesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 18), noseMat);
    noseMesh.scale.set(1.28, 0.86, 0.82);
    noseMesh.position.set(0, 0.11, 0.185);

    const noseHighlight = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 10, 10),
      eyeSparkleMat
    );
    noseHighlight.scale.set(1.4, 0.65, 0.5);
    noseHighlight.position.set(-0.038, 0.14, 0.275);

    // Expressive Happy Mouth Curve + Cute Pink Tongue Peek
    const mouthMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.017, 10, 20, Math.PI),
      noseMat
    );
    mouthMesh.rotation.z = Math.PI;
    mouthMesh.position.set(0, -0.055, 0.195);

    const tongueMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 12, 12),
      tonguePinkMat
    );
    tongueMesh.scale.set(1.1, 0.65, 0.45);
    tongueMesh.position.set(0, -0.105, 0.182);

    // Rosy Blush Pads on Cheeks
    const blushGeo = new THREE.CircleGeometry(0.11, 18);
    const leftBlush = new THREE.Mesh(blushGeo, cheekBlushMat);
    leftBlush.position.set(-0.46, -0.01, 0.07);
    leftBlush.rotation.y = -0.34;

    const rightBlush = new THREE.Mesh(blushGeo, cheekBlushMat);
    rightBlush.position.set(0.46, -0.01, 0.07);
    rightBlush.rotation.y = 0.34;

    // Delicate Whiskers (2 per side)
    const whiskerGeo = new THREE.CylinderGeometry(0.007, 0.003, 0.22, 6);
    whiskerGeo.rotateZ(Math.PI / 2);
    for (let side of [-1, 1]) {
      for (let w = 0; w < 2; w++) {
        const whisker = new THREE.Mesh(whiskerGeo, creamMat);
        whisker.position.set(side * 0.36, -0.02 - w * 0.052, 0.12);
        whisker.rotation.z = side * (-0.08 - w * 0.1);
        whisker.rotation.y = side * -0.24;
        snoutGroup.add(whisker);
      }
    }

    snoutGroup.add(
      noseBridge,
      leftCheek,
      rightCheek,
      chinMesh,
      noseMesh,
      noseHighlight,
      mouthMesh,
      tongueMesh,
      leftBlush,
      rightBlush
    );
    headPivot.add(snoutGroup);

    // 5. Multi-Layered Glossy Eyes + Expressive Eyebrows
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, 0.13, 0.81);

    const buildExpressiveEye = (side) => {
      const eyeContainer = new THREE.Group();
      eyeContainer.position.set(side * 0.32, 0, 0);

      // Subtle Sclera Cushion
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 20), eyeScleraMat);
      sclera.scale.set(1.02, 1.12, 0.56);

      // Warm Amber-Brown Iris
      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.132, 20, 20), eyeIrisMat);
      iris.scale.set(1, 1.1, 0.62);
      iris.position.set(0, 0, 0.018);

      // Deep Glossy Pupil
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.112, 18, 18), eyeDarkMat);
      pupil.scale.set(1, 1.1, 0.65);
      pupil.position.set(0, 0, 0.032);

      // Primary Upper-Right Catchlight
      const mainSparkle = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 12, 12),
        eyeSparkleMat
      );
      mainSparkle.position.set(0.04, 0.046, 0.102);

      // Secondary Lower-Left Micro Catchlight
      const subSparkle = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 10, 10),
        eyeSparkleMat
      );
      subSparkle.position.set(-0.036, -0.04, 0.098);

      eyeContainer.add(sclera, iris, pupil, mainSparkle, subSparkle);
      return eyeContainer;
    };

    const leftEye = buildExpressiveEye(-1);
    const rightEye = buildExpressiveEye(1);
    eyesGroup.add(leftEye, rightEye);

    // Expressive Sculpted Eyebrows
    const browGeo = new THREE.CapsuleGeometry(0.032, 0.15, 8, 12);
    browGeo.rotateZ(Math.PI / 2);

    const leftBrow = new THREE.Mesh(browGeo, maneSecondaryMat);
    leftBrow.position.set(-0.33, 0.22, 0.06);
    leftBrow.rotation.z = 0.08;

    const rightBrow = new THREE.Mesh(browGeo, maneSecondaryMat);
    rightBrow.position.set(0.33, 0.22, 0.06);
    rightBrow.rotation.z = -0.08;

    eyesGroup.add(leftBrow, rightBrow);
    headPivot.add(eyesGroup);

    // 6. Authentic Uzbek Do'ppi (Chust Tubeteika): 4-sided tapered velvet cap + emerald silk trim + 4 white bodom motifs
    const doppiGroup = new THREE.Group();
    doppiGroup.position.set(0, 0.89, 0.06);
    doppiGroup.rotation.x = -0.06;

    // 4-sided tapered velvet cap (rotated 45 deg so flat faces align with +-X and +-Z)
    const doppiBaseGeo = new THREE.CylinderGeometry(0.48, 0.62, 0.32, 4);
    const doppiBase = new THREE.Mesh(doppiBaseGeo, doppiVelvetMat);
    doppiBase.rotation.y = Math.PI / 4;
    doppiGroup.add(doppiBase);

    // Top Crown Pyramid Dome & Gold Finial Button
    const doppiTopGeo = new THREE.CylinderGeometry(0.1, 0.48, 0.07, 4);
    const doppiTop = new THREE.Mesh(doppiTopGeo, doppiVelvetMat);
    doppiTop.position.y = 0.195;
    doppiTop.rotation.y = Math.PI / 4;
    doppiGroup.add(doppiTop);

    const doppiFinial = new THREE.Mesh(
      new THREE.SphereGeometry(0.048, 12, 12),
      goldAccentMat
    );
    doppiFinial.position.y = 0.24;
    doppiGroup.add(doppiFinial);

    // Decorative Emerald Silk Trim Band + Gold Piping at Base of Do'ppi
    const doppiRimGeo = new THREE.CylinderGeometry(0.625, 0.64, 0.06, 4);
    const doppiRim = new THREE.Mesh(doppiRimGeo, doppiTrimMat);
    doppiRim.position.y = -0.135;
    doppiRim.rotation.y = Math.PI / 4;
    doppiGroup.add(doppiRim);

    const doppiGoldLineGeo = new THREE.CylinderGeometry(0.632, 0.636, 0.016, 4);
    const doppiGoldLine = new THREE.Mesh(doppiGoldLineGeo, goldAccentMat);
    doppiGoldLine.position.y = -0.102;
    doppiGoldLine.rotation.y = Math.PI / 4;
    doppiGroup.add(doppiGoldLine);

    // 4 White Embroidered Bodom (Almond Arch) Motifs + Flanking Pearl Dots flush on the 4 flat walls
    // Apothem of 4-sided cylinder (mid-radius 0.55) is 0.55 * cos(pi/4) = 0.389; wall slope is ~0.29 rad
    const pearlDotGeo = new THREE.SphereGeometry(0.02, 8, 8);
    for (let i = 0; i < 4; i++) {
      const sideAngle = (i * Math.PI) / 2;
      const sideHolder = new THREE.Group();
      sideHolder.rotation.y = sideAngle;

      // Wall-aligned plaque group tilted to match the tapered Do'ppi wall slope
      const wallMotif = new THREE.Group();
      wallMotif.position.set(0, 0.01, 0.392);
      wallMotif.rotation.x = -0.29;

      // Authentic Uzbek Bodom Arch (Crescent/Almond Embroidery)
      const bodomArch = new THREE.Mesh(
        new THREE.TorusGeometry(0.058, 0.016, 8, 16, Math.PI * 1.15),
        doppiEmbroideryMat
      );
      bodomArch.rotation.z = -0.075 * Math.PI;
      bodomArch.scale.set(1.15, 0.85, 0.5);

      const bodomCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 10, 10),
        doppiEmbroideryMat
      );
      bodomCore.scale.set(1.1, 0.75, 0.45);
      bodomCore.position.set(0, -0.005, 0.004);

      const leftPearl = new THREE.Mesh(pearlDotGeo, doppiEmbroideryMat);
      leftPearl.scale.set(1, 1, 0.5);
      leftPearl.position.set(-0.145, -0.01, 0);

      const rightPearl = new THREE.Mesh(pearlDotGeo, doppiEmbroideryMat);
      rightPearl.scale.set(1, 1, 0.5);
      rightPearl.position.set(0.145, -0.01, 0);

      wallMotif.add(bodomArch, bodomCore, leftPearl, rightPearl);
      sideHolder.add(wallMotif);
      doppiGroup.add(sideHolder);
    }

    headPivot.add(doppiGroup);

    // 7. Cozy Upper Torso, Uzbek Chapan Collar, Fluffy Cream Chest Tuft & Sculpted 3-Toe Paws
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, -0.86, 0.0);

    const bodyMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.52, 24, 24),
      goldenFurMat
    );
    bodyMesh.scale.set(1.06, 0.84, 0.82);
    torsoGroup.add(bodyMesh);

    // Uzbek Bekasam Turquoise-Emerald Collar Ring & Gold Clasp (cleanly seated around the neck)
    const collarMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.044, 14, 32),
      chapanCollarMat
    );
    collarMesh.rotation.x = Math.PI / 2 + 0.18;
    collarMesh.position.set(0, 0.21, 0.04);
    torsoGroup.add(collarMesh);

    // Fluffy Cream Fur Chest Tuft
    const chestTuft = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 18, 18),
      creamMat
    );
    chestTuft.scale.set(1.12, 0.88, 0.62);
    chestTuft.position.set(0, 0.01, 0.33);
    torsoGroup.add(chestTuft);

    const goldMedallion = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.068, 0),
      goldAccentMat
    );
    goldMedallion.scale.set(1, 1, 0.48);
    goldMedallion.position.set(0, 0.14, 0.44);
    torsoGroup.add(goldMedallion);

    sherikGroup.add(torsoGroup);

    // Sculpted Paws with 3 Cute Toe Cushions
    const buildSculptedPaw = (side) => {
      const pawGroup = new THREE.Group();
      pawGroup.position.set(side * 0.48, -0.92, 0.48);
      pawGroup.rotation.y = side * -0.15;

      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 18), goldenFurMat);
      palm.scale.set(1.06, 0.76, 0.9);
      pawGroup.add(palm);

      const toeGeo = new THREE.SphereGeometry(0.064, 12, 12);
      for (let tIdx = -1; tIdx <= 1; tIdx++) {
        const toe = new THREE.Mesh(toeGeo, creamMat);
        toe.scale.set(0.95, 0.85, 0.75);
        toe.position.set(tIdx * 0.072, -0.018, 0.145 - Math.abs(tIdx) * 0.018);
        pawGroup.add(toe);
      }

      return pawGroup;
    };

    const leftPaw = buildSculptedPaw(-1);
    const rightPaw = buildSculptedPaw(1);
    sherikGroup.add(leftPaw, rightPaw);

    // 8. Grounding Contact Shadow Disc
    const shadowDiscGeo = new THREE.CircleGeometry(1.08, 28);
    const shadowDiscMat = new THREE.MeshBasicMaterial({
      color: 0x030712,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -1.28, 0);
    scene.add(shadowDisc);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Strict Clamped Pointer Tracking State
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      if (!interactive) return;
      const clientX = e.touches ? e.touches[0]?.clientX : e.clientX;
      const clientY = e.touches ? e.touches[0]?.clientY : e.clientY;
      if (typeof clientX !== 'number' || typeof clientY !== 'number') return;

      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);

      const normX = THREE.MathUtils.clamp((clientX - vw / 2) / (vw / 2), -1, 1);
      const normY = THREE.MathUtils.clamp((clientY - vh / 2) / (vh / 2), -1, 1);

      // Strictly clamp horizontal turn to ±12° (0.22 rad) and vertical tilt to ±7° (0.12 rad)
      pointerTarget.x = normX * 0.22;
      pointerTarget.y = normY * 0.12;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || size;
      const h = container.clientHeight || size;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Software WebGL Paced Loop Helper
    let frameId = 0;
    let isUnmounted = false;
    const startTime = performance.now();

    function afterDraw(cb) {
      if (isUnmounted) return;
      const gl = renderer.getContext();
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isUnmounted) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (isUnmounted) return;
      const t = (performance.now() - startTime) * 0.001;
      const activeMood = moodRef.current;

      // Soft lerp interpolation factor of 0.045
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;

      // Periodic blinking every 3.5s
      const blinkCycle = t % 3.5;
      let eyeScaleY = 1;
      if (blinkCycle > 3.32) {
        const phase = (blinkCycle - 3.32) / 0.18;
        eyeScaleY = Math.max(0.08, Math.abs(Math.cos(phase * Math.PI)));
      }
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      // Apply Mood Kinematics
      if (activeMood === 'happy' || activeMood === 'celebrating') {
        const bounce = Math.abs(Math.sin(t * 7.5)) * 0.2;
        sherikGroup.position.y = 0.05 + bounce;
        sherikGroup.scale.setScalar(1 + Math.sin(t * 7.5) * 0.03);

        headPivot.rotation.y = pointerCurrent.x + Math.sin(t * 5) * 0.1;
        headPivot.rotation.x = pointerCurrent.y - 0.06;
        headPivot.rotation.z = Math.sin(t * 6) * 0.07;

        // Joyful raised eyebrows
        leftBrow.position.y = 0.26;
        rightBrow.position.y = 0.26;
        leftBrow.rotation.z = 0.16;
        rightBrow.rotation.z = -0.16;

        // Ear wiggles & paws waving
        leftEarGroup.rotation.z = 0.12 + Math.sin(t * 10) * 0.15;
        rightEarGroup.rotation.z = -0.12 - Math.sin(t * 10) * 0.15;
        leftPaw.position.y = -0.68 + Math.sin(t * 9) * 0.16;
        rightPaw.position.y = -0.68 + Math.cos(t * 9) * 0.16;
      } else if (activeMood === 'sad') {
        // Head droops downward with empathetic brow tilt
        sherikGroup.position.y = -0.04 + Math.sin(t * 1.8) * 0.03;
        sherikGroup.scale.setScalar(0.97 + Math.sin(t * 1.8) * 0.015);

        headPivot.rotation.y = pointerCurrent.x * 0.5;
        headPivot.rotation.x = 0.24 + Math.sin(t * 1.8) * 0.03;
        headPivot.rotation.z = Math.sin(t * 1.5) * 0.03;

        leftBrow.position.y = 0.21;
        rightBrow.position.y = 0.21;
        leftBrow.rotation.z = 0.26;
        rightBrow.rotation.z = -0.26;

        leftEarGroup.rotation.z = 0.22;
        rightEarGroup.rotation.z = -0.22;
        leftPaw.position.y = -0.94;
        rightPaw.position.y = -0.94;
      } else if (activeMood === 'speaking') {
        // Rhythmic nodding & expressive mouth movement during audio playback
        sherikGroup.position.y = 0.05 + Math.sin(t * 4.5) * 0.05;
        const nod = Math.sin(t * 11) * 0.075;
        headPivot.rotation.y = pointerCurrent.x + Math.sin(t * 3.2) * 0.05;
        headPivot.rotation.x = pointerCurrent.y + nod;
        headPivot.rotation.z = Math.sin(t * 4) * 0.03;

        leftBrow.position.y = 0.24 + Math.abs(Math.sin(t * 10)) * 0.025;
        rightBrow.position.y = 0.24 + Math.abs(Math.sin(t * 10)) * 0.025;

        snoutGroup.scale.y = 1 + Math.abs(Math.sin(t * 12)) * 0.11;
        leftPaw.position.y = -0.84 + Math.sin(t * 6) * 0.05;
        rightPaw.position.y = -0.84 - Math.sin(t * 6) * 0.05;
      } else {
        // 'idle': Gentle floating sine-wave float and subtle breathing scale
        sherikGroup.position.y = 0.05 + Math.sin(t * 2.2) * 0.065;
        const breath = 1 + Math.sin(t * 2.2) * 0.018;
        sherikGroup.scale.set(breath, breath, breath);

        headPivot.rotation.y = pointerCurrent.x;
        headPivot.rotation.x = pointerCurrent.y;
        headPivot.rotation.z = Math.sin(t * 1.4) * 0.02;

        leftBrow.position.y = 0.23;
        rightBrow.position.y = 0.23;
        leftBrow.rotation.z = 0.08;
        rightBrow.rotation.z = -0.08;

        snoutGroup.scale.y = 1;
        leftEarGroup.rotation.z = 0.12 + Math.sin(t * 2.5) * 0.03;
        rightEarGroup.rotation.z = -0.12 - Math.sin(t * 2.5) * 0.03;
        leftPaw.position.y = -0.88 + Math.sin(t * 2.2 + 0.5) * 0.03;
        rightPaw.position.y = -0.88 + Math.sin(t * 2.2 + 0.5) * 0.03;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      isUnmounted = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      scene.traverse((obj) => {
        if (obj.isMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      envTexture?.dispose();
      renderer.dispose();
    };
  }, [size, interactive]);

  return (
    <div
      data-testid="sherik-3d-canvas"
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      aria-label="Sherik 3D Maskoti"
    >
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
}
