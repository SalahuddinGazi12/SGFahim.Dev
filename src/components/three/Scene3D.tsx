import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Fixed full-screen neon "game level" rendered behind the whole page.
 * - Hero crystal on the right of the first screen
 * - Scrolling the page flies the camera forward through floating low-poly
 *   shapes and spinning coins over an endless grid runway
 * - Mouse gives a little camera parallax
 */

const PALETTE = [0x22d3ee, 0xe879f9, 0xfacc15, 0x818cf8, 0x34d399];
const PATH_LENGTH = 80; // how far the camera flies over the full page scroll
const CAMERA_START_Z = 12;
const GRID_CELL = 2;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

interface Floater {
  object: THREE.Object3D;
  spin: THREE.Vector3;
  baseY: number;
  bobSpeed: number;
  bobAmp: number;
  phase: number;
}

const shapeFactories: Array<() => THREE.BufferGeometry> = [
  () => new THREE.IcosahedronGeometry(1, 0),
  () => new THREE.OctahedronGeometry(1.1, 0),
  () => new THREE.TetrahedronGeometry(1.2, 0),
  () => new THREE.BoxGeometry(1.3, 1.3, 1.3),
  () => new THREE.TorusGeometry(0.9, 0.3, 8, 18),
  () => new THREE.TorusKnotGeometry(0.7, 0.22, 64, 8),
  () => new THREE.DodecahedronGeometry(1, 0),
];

function createRenderer(lowPower: boolean): THREE.WebGLRenderer | null {
  try {
    return new THREE.WebGLRenderer({
      antialias: !lowPower,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null; // WebGL unavailable: the CSS gradient background stays
  }
}

function makeNeonShape(color: number, geometry: THREE.BufferGeometry): THREE.Group {
  const group = new THREE.Group();
  group.add(
    new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color: 0x120f2e,
        emissive: color,
        emissiveIntensity: 0.25,
        flatShading: true,
        metalness: 0.4,
        roughness: 0.35,
      }),
    ),
  );
  group.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 20),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 }),
    ),
  );
  return group;
}

const Scene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = window.innerWidth < 768;
    const motionScale = reduceMotion ? 0.15 : 1;

    const renderer = createRenderer(lowPower);
    if (!renderer) return;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070516, 0.022);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      220,
    );
    camera.position.set(0, 1, CAMERA_START_Z);

    // ---- Lights ----
    scene.add(new THREE.AmbientLight(0x6a63b8, 0.9));
    const keyLight = new THREE.DirectionalLight(0x22d3ee, 2.2);
    keyLight.position.set(-6, 6, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xe879f9, 2);
    rimLight.position.set(6, -2, 4);
    scene.add(rimLight);

    // ---- Neon grid runway ----
    const grid = new THREE.GridHelper(220, 110, 0xe879f9, 0x22d3ee);
    grid.position.y = -5;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.55;
    scene.add(grid);

    // ---- Starfield ----
    const starCount = lowPower ? 500 : 1300;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const tint = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = rand(-70, 70);
      starPositions[i * 3 + 1] = rand(-20, 45);
      starPositions[i * 3 + 2] = rand(-110, 30);
      tint.setHex(Math.random() < 0.7 ? 0xffffff : PALETTE[Math.floor(Math.random() * PALETTE.length)]);
      starColors[i * 3] = tint.r;
      starColors[i * 3 + 1] = tint.g;
      starColors[i * 3 + 2] = tint.b;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        size: 0.16,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        fog: false,
      }),
    );
    scene.add(stars);

    // ---- Floating low-poly shapes along the flight path ----
    const floaters: Floater[] = [];
    const shapeCount = lowPower ? 16 : 32;
    for (let i = 0; i < shapeCount; i++) {
      const factory = shapeFactories[i % shapeFactories.length];
      const shape = makeNeonShape(PALETTE[i % PALETTE.length], factory());
      const side = i % 2 === 0 ? 1 : -1;
      const scale = rand(0.6, 1.7);
      shape.scale.setScalar(scale);
      const y = rand(-3, 6);
      shape.position.set(side * rand(4.5, 14), y, -6 - (i / shapeCount) * (PATH_LENGTH - 4) + rand(-2, 2));
      shape.rotation.set(rand(0, Math.PI), rand(0, Math.PI), 0);
      scene.add(shape);
      floaters.push({
        object: shape,
        spin: new THREE.Vector3(rand(-0.4, 0.4), rand(-0.5, 0.5), rand(-0.2, 0.2)),
        baseY: y,
        bobSpeed: rand(0.4, 1),
        bobAmp: rand(0.2, 0.7),
        phase: rand(0, Math.PI * 2),
      });
    }

    // ---- Spinning coins trail ----
    const coinGeometry = new THREE.CylinderGeometry(0.45, 0.45, 0.1, 20);
    coinGeometry.rotateX(Math.PI / 2);
    const coinMaterial = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xfacc15,
      emissiveIntensity: 0.6,
      metalness: 0.6,
      roughness: 0.3,
    });
    const coins: THREE.Mesh[] = [];
    const coinCount = lowPower ? 14 : 28;
    for (let k = 0; k < coinCount; k++) {
      const coin = new THREE.Mesh(coinGeometry, coinMaterial);
      coin.position.set(Math.sin(k * 0.45) * 5.5, -1.4 + Math.cos(k * 0.7) * 1.3, -4 - k * 2.8);
      scene.add(coin);
      coins.push(coin);
    }

    // ---- Hero crystal ----
    const hero = new THREE.Group();
    const coreGeometry = new THREE.IcosahedronGeometry(1.7, 1);
    const core = new THREE.Mesh(
      coreGeometry,
      new THREE.MeshStandardMaterial({
        color: 0x0d0a24,
        emissive: 0x22d3ee,
        emissiveIntensity: 0.45,
        flatShading: true,
        metalness: 0.5,
        roughness: 0.25,
      }),
    );
    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeometry),
      new THREE.LineBasicMaterial({ color: 0xa5f3fc }),
    );
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.6, 0.05, 160, 8, 2, 3),
      new THREE.MeshBasicMaterial({ color: 0xe879f9 }),
    );
    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.025, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.8 }),
    );
    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.025, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.7 }),
    );
    ringA.rotation.x = Math.PI / 2.4;
    ringB.rotation.set(Math.PI / 3, Math.PI / 5, 0);
    hero.add(core, coreEdges, knot, ringA, ringB);

    const orbiterGeometry = new THREE.OctahedronGeometry(0.28, 0);
    const orbiters: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const orbiter = new THREE.Mesh(
        orbiterGeometry,
        new THREE.MeshBasicMaterial({ color: PALETTE[i] }),
      );
      hero.add(orbiter);
      orbiters.push(orbiter);
    }
    scene.add(hero);

    const layoutHero = () => {
      const aspect = window.innerWidth / window.innerHeight;
      if (aspect > 1.25) {
        hero.position.set(Math.min(5.2, aspect * 2.6), 0.3, 0);
        hero.scale.setScalar(1);
      } else {
        hero.position.set(0, 3.4, -6);
        hero.scale.setScalar(0.7);
      }
    };
    layoutHero();

    // ---- Input: scroll + pointer ----
    let targetProgress = 0;
    let progress = 0;
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      targetProgress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    updateScroll();

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (reduceMotion) return;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      layoutHero();
      updateScroll();
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    // ---- Render loop ----
    let rafId = 0;
    let last = performance.now() / 1000;
    let time = 0;
    let floorOffset = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      const now = performance.now() / 1000;
      const dt = Math.min(now - last, 0.05);
      last = now;
      time += dt * motionScale;

      // Camera flies forward as the page scrolls
      const lag = targetProgress - progress;
      progress += lag * Math.min(1, dt * 4);
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);

      const camZ = CAMERA_START_Z - progress * PATH_LENGTH;
      const swayX = Math.sin(progress * Math.PI * 4) * 1.2;
      const swayY = 1 + Math.cos(progress * Math.PI * 3) * 0.6;
      camera.position.set(swayX + pointer.x * 1.2, swayY - pointer.y * 0.6, camZ);
      camera.lookAt(camera.position.x * 0.5, 0.2, camZ - 12);

      // Endless runway: snap to the cell grid, add a constant glide + scroll boost
      floorOffset = (floorOffset + dt * motionScale * (1.5 + Math.min(Math.abs(lag) * 500, 14))) % GRID_CELL;
      grid.position.z = Math.round(camZ / GRID_CELL) * GRID_CELL + floorOffset;

      stars.rotation.z = time * 0.01;

      for (const f of floaters) {
        f.object.rotation.x += f.spin.x * dt * motionScale;
        f.object.rotation.y += f.spin.y * dt * motionScale;
        f.object.rotation.z += f.spin.z * dt * motionScale;
        f.object.position.y = f.baseY + Math.sin(time * f.bobSpeed + f.phase) * f.bobAmp;
      }

      for (const coin of coins) {
        coin.rotation.y += dt * 2.4 * motionScale;
      }

      core.rotation.y += dt * 0.4 * motionScale;
      coreEdges.rotation.copy(core.rotation);
      knot.rotation.x += dt * 0.2 * motionScale;
      knot.rotation.y += dt * 0.3 * motionScale;
      ringA.rotation.z += dt * 0.35 * motionScale;
      ringB.rotation.z -= dt * 0.25 * motionScale;
      orbiters.forEach((orbiter, i) => {
        const a = time * 0.9 + (i * Math.PI) / 2;
        orbiter.position.set(Math.cos(a) * 3.6, Math.sin(a * 1.3) * 1.2, Math.sin(a) * 3.6);
        orbiter.rotation.y = a * 2;
      });
      hero.rotation.y += (pointer.x * 0.6 - hero.rotation.y) * Math.min(1, dt * 2);
      hero.rotation.x += (pointer.y * 0.35 - hero.rotation.x) * Math.min(1, dt * 2);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      scene.traverse((obj) => {
        const item = obj as THREE.Mesh;
        if (item.geometry) item.geometry.dispose();
        if (item.material) {
          if (Array.isArray(item.material)) item.material.forEach((m) => m.dispose());
          else item.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
};

export default Scene3D;
