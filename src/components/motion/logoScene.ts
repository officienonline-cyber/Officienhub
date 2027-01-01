import {
  AmbientLight,
  Color,
  DirectionalLight,
  Group,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { LOGO_PATHS, LOGO_VIEWBOX } from '../ui/logoShape';

/**
 * Hero scene: the OfficienHub mark built from loose blocks. Blocks near the
 * pointer spring towards the visitor, a tap sends a ripple through them, a
 * sideways drag turns the whole mark, and scrolling away takes it apart.
 */

export interface LogoScene {
  resize: () => void;
  pointerMove: (x: number, y: number) => void;
  pointerDown: (x: number, y: number) => boolean;
  pointerUp: () => void;
  pointerLeave: () => void;
  setRunning: (running: boolean) => void;
  destroy: () => void;
}

interface SceneOptions {
  /** Scroll progress of the hero leaving the viewport, 0 to 1. */
  getProgress: () => number;
  getTextElement: () => HTMLElement | null;
  still: boolean;
}

interface Block {
  x: number;
  y: number;
  size: number;
  color: Color;
  z: number;
  vz: number;
  /** Where the block flies in from, and to. */
  away: Vector3;
  spin: number;
  delay: number;
}

const COLUMNS = 44;
const DEPTH = 1.6;
const REACH = 6.5;
const FOV = 32;
const INTRO_SECONDS = 1.3;
const LIME = new Color('#A3E635');

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 4);

/** Deterministic, so the composition is the same on every visit. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/** Sample the vector mark on a grid; edge blocks shrink to follow the curves. */
function createBlocks(): Block[] {
  const cell = 12;
  const rows = Math.round((COLUMNS * LOGO_VIEWBOX.height) / LOGO_VIEWBOX.width);
  const canvas = document.createElement('canvas');
  canvas.width = COLUMNS * cell;
  canvas.height = rows * cell;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return [];
  context.scale(canvas.width / LOGO_VIEWBOX.width, canvas.height / LOGO_VIEWBOX.height);

  const random = createRandom(7);
  const blocks: Block[] = [];
  const parts = [
    { path: LOGO_PATHS.o, color: '#123A73' },
    { path: LOGO_PATHS.door, color: '#1593FF' },
    { path: LOGO_PATHS.h, color: '#123A73' },
  ];
  // Each cell holds one block, in the colour of the part that fills most of it.
  const layers = parts.map((part) => {
    context.clearRect(0, 0, LOGO_VIEWBOX.width, LOGO_VIEWBOX.height);
    context.fill(new Path2D(part.path));
    return context.getImageData(0, 0, canvas.width, canvas.height).data;
  });
  const coverageOf = (data: Uint8ClampedArray, row: number, column: number) => {
    let filled = 0;
    for (let y = 0; y < cell; y += 1) {
      for (let x = 0; x < cell; x += 1) {
        filled += data[((row * cell + y) * canvas.width + column * cell + x) * 4 + 3];
      }
    }
    return filled / (255 * cell * cell);
  };

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const shares = layers.map((data) => coverageOf(data, row, column));
      const coverage = Math.min(1, shares[0] + shares[1] + shares[2]);
      if (coverage < 0.16) continue;
      const part = parts[shares.indexOf(Math.max(...shares))];
      const angle = random() * Math.PI * 2;
      const distance = 14 + random() * 26;
      blocks.push({
        x: column - (COLUMNS - 1) / 2,
        y: (rows - 1) / 2 - row,
        size: 0.92 * Math.sqrt(coverage),
        color: new Color(part.color).multiplyScalar(0.88 + random() * 0.12),
        z: 0,
        vz: 0,
        away: new Vector3(Math.cos(angle) * distance, Math.sin(angle) * distance, (random() - 0.35) * 44),
        spin: (random() - 0.5) * 7,
        delay: (column / COLUMNS) * 0.4 + random() * 0.15,
      });
    }
  }
  return blocks;
}

export function createLogoScene(canvas: HTMLCanvasElement, options: SceneOptions): LogoScene | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return null;
  }

  const blocks = createBlocks();
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 1, 400);
  const root = new Group();
  scene.add(root);

  scene.add(new AmbientLight('#E6F0FF', 2.2));
  const key = new DirectionalLight('#FFFFFF', 2.6);
  key.position.set(-14, 22, 30);
  scene.add(key);
  const rim = new DirectionalLight('#FFC9AE', 1.8);
  rim.position.set(26, -14, 6);
  scene.add(rim);

  const geometry = new RoundedBoxGeometry(1, 1, 1, 2, 0.1);
  const material = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.05 });
  const mesh = new InstancedMesh(geometry, material, blocks.length);
  mesh.frustumCulled = false;
  root.add(mesh);

  const dummy = new Object3D();
  const tint = new Color();
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const plane = new Plane();
  const normal = new Vector3();
  const origin = new Vector3();
  const hit = new Vector3();

  let width = 1;
  let height = 1;
  let region = { left: 0, top: 0, right: 1, bottom: 1 };
  let pointer: { x: number; y: number } | null = null;
  let drag: { x: number; y: number; moved: boolean } | null = null;
  let ripple: { x: number; y: number; start: number } | null = null;
  let turn = 0;
  let turnSpeed = 0;
  let tiltX = 0;
  let tiltY = 0;
  let time = 0;
  let last = 0;
  let frame = 0;
  let running = false;
  let slowFrames = 0;
  let pixelRatio = Math.min(2, window.devicePixelRatio || 1);

  /** Pointer position on the face of the mark, in block units. */
  const project = (x: number, y: number): Vector3 | null => {
    ndc.set((x / width) * 2 - 1, -(y / height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    root.updateMatrixWorld();
    normal.set(0, 0, 1).transformDirection(root.matrixWorld);
    plane.setFromNormalAndCoplanarPoint(normal, origin.setFromMatrixPosition(root.matrixWorld));
    return raycaster.ray.intersectPlane(plane, hit) ? root.worldToLocal(hit) : null;
  };

  const draw = (delta: number) => {
    const still = options.still;
    const progress = still ? 0 : clamp01(options.getProgress());
    const scatter = Math.pow(clamp01((progress - 0.12) / 0.75), 1.6);

    if (!drag) {
      turn += turnSpeed * delta;
      turnSpeed *= Math.exp(-2.4 * delta);
      // Ease back to the nearest front-facing turn.
      const rest = Math.round(turn / (Math.PI * 2)) * Math.PI * 2;
      turn += (rest - turn) * (1 - Math.exp(-1.6 * delta));
    }
    const wantY = pointer ? (pointer.x / width - 0.5) * 0.5 : Math.sin(time * 0.5) * 0.16;
    const wantX = pointer ? (pointer.y / height - 0.5) * 0.3 : Math.cos(time * 0.4) * 0.07;
    const follow = 1 - Math.exp(-5 * delta);
    tiltY += (wantY - tiltY) * follow;
    tiltX += (wantX - tiltX) * follow;
    root.rotation.set(still ? 0.06 : tiltX, still ? -0.3 : turn + tiltY - 0.22 + progress * 0.9, 0);

    const local = pointer && !still ? project(pointer.x, pointer.y) : null;
    const px = local?.x ?? 0;
    const py = local?.y ?? 0;
    const facing = Math.cos(root.rotation.y) < 0 ? -1 : 1;
    const rippleAge = ripple ? time - ripple.start : 0;
    if (rippleAge > 2) ripple = null;

    for (let i = 0; i < blocks.length; i += 1) {
      const block = blocks[i];
      let target = still ? 0 : Math.sin(block.x * 0.22 + block.y * 0.16 - time * 1.5) * 0.35;
      if (local) {
        const d2 = (block.x - px) ** 2 + (block.y - py) ** 2;
        target += 6.5 * facing * Math.exp(-d2 / (REACH * REACH * 0.5));
      }
      if (ripple) {
        const gap = Math.hypot(block.x - ripple.x, block.y - ripple.y) - rippleAge * 30;
        target += 7 * facing * Math.exp((-gap * gap) / 10) * (1 - rippleAge / 2);
      }
      block.vz += (target - block.z) * 130 * delta;
      block.vz *= Math.exp(-13 * delta);
      block.z += block.vz * delta;

      const arrived = still ? 1 : easeOut((time - block.delay) / INTRO_SECONDS);
      const loose = Math.max(1 - arrived, scatter);
      dummy.position.set(
        block.x + block.away.x * loose,
        block.y + block.away.y * loose,
        block.z + block.away.z * loose
      );
      dummy.rotation.set(block.spin * loose, block.spin * loose * 0.7, 0);
      const size = block.size * (1 - scatter * 0.5);
      dummy.scale.set(size, size, DEPTH * (1 - loose * 0.4));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      tint.copy(block.color).lerp(LIME, clamp01((Math.abs(block.z) - 0.6) / 3.4));
      mesh.setColorAt(i, tint);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    const elapsed = Math.max(0, (now - last) / 1000);
    last = now;
    // The clock follows real time; only the springs need small steps.
    time += Math.min(0.25, elapsed);
    draw(Math.min(0.033, elapsed));
    // Slow device: trade sharpness for speed, once.
    slowFrames = elapsed > 0.04 ? slowFrames + 1 : 0;
    if (slowFrames === 12 && pixelRatio > 1) {
      pixelRatio = 1;
      renderer.setPixelRatio(1);
    }
    frame = running ? requestAnimationFrame(loop) : 0;
  };

  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    width = bounds.width;
    height = bounds.height;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);

    // The mark sits beside the copy on wide screens and below it on phones.
    const text = options.getTextElement();
    const gutter = Math.max(24, (width - 1280) / 2 + 24);
    region = { left: 24, right: width - 24, top: 24, bottom: height - 24 };
    if (text) {
      // Offsets ignore the scroll transform on the copy.
      let left = 0;
      let top = 0;
      let node: HTMLElement | null = text;
      while (node && node !== canvas.parentElement) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      if (width >= 1024) {
        region.left = left + text.offsetWidth + 24;
        region.right = width - gutter;
      } else {
        region.top = top + text.offsetHeight + 28;
      }
    }

    const distance = 90;
    const unitsPerPixel = (2 * distance * Math.tan((FOV * Math.PI) / 360)) / height;
    const rows = (COLUMNS * LOGO_VIEWBOX.height) / LOGO_VIEWBOX.width;
    const scale =
      Math.min(
        ((region.right - region.left) * 0.92) / COLUMNS,
        ((region.bottom - region.top) * 0.86) / rows
      ) * unitsPerPixel;
    camera.aspect = width / height;
    camera.position.set(0, 0, distance);
    camera.updateProjectionMatrix();
    root.scale.setScalar(Math.max(0.05, scale));
    root.position.set(
      ((region.left + region.right) / 2 - width / 2) * unitsPerPixel,
      (height / 2 - (region.top + region.bottom) / 2) * unitsPerPixel,
      0
    );
    if (options.still || !running) draw(0);
  };

  const inRegion = (x: number, y: number) =>
    x >= region.left && x <= region.right && y >= region.top && y <= region.bottom;

  resize();

  return {
    resize,
    pointerMove: (x, y) => {
      if (drag) {
        const step = (x - drag.x) * 0.009;
        if (Math.abs(x - drag.x) > 2) drag.moved = true;
        turn += step;
        turnSpeed = step * 40;
        drag.x = x;
        drag.y = y;
      }
      pointer = { x, y };
    },
    pointerDown: (x, y) => {
      if (options.still || !inRegion(x, y)) return false;
      pointer = { x, y };
      drag = { x, y, moved: false };
      turnSpeed = 0;
      return true;
    },
    pointerUp: () => {
      if (drag && !drag.moved) {
        const point = project(drag.x, drag.y);
        if (point) ripple = { x: point.x, y: point.y, start: time };
      }
      drag = null;
    },
    pointerLeave: () => {
      pointer = null;
      drag = null;
    },
    setRunning: (next) => {
      const wanted = next && !options.still;
      if (wanted === running) return;
      running = wanted;
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else cancelAnimationFrame(frame);
    },
    destroy: () => {
      running = false;
      cancelAnimationFrame(frame);
      geometry.dispose();
      material.dispose();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
