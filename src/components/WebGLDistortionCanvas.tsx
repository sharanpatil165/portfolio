"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface WebGLDistortionCanvasProps {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  hovered: boolean;
  mousePos: { x: number; y: number };
  className?: string;
}

const DETAILED_CHARS = " .,:;-~=+*#%@&$W";

function createAsciiBlocksAtlas(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const cols = DETAILED_CHARS.length; // 16 glyphs per row
  const rows = 2; // Row 0: Detailed ASCII, Row 1: Horizontal Blocks
  const cellSize = 64;

  const canvas = document.createElement("canvas");
  canvas.width = cols * cellSize;
  canvas.height = rows * cellSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Row 0: Detailed ASCII characters
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${Math.floor(cellSize * 0.72)}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;

  for (let i = 0; i < cols; i++) {
    const ch = DETAILED_CHARS[i];
    if (ch !== " ") {
      ctx.fillText(ch, i * cellSize + cellSize / 2, cellSize / 2 + 2);
    }
  }

  // Row 1: Horizontal block bars (Grainrad BLOCKS pass)
  for (let i = 0; i < cols; i++) {
    const level = i / (cols - 1); // 0.0 -> 1.0
    if (level <= 0.05) continue;

    const x0 = i * cellSize;
    const y0 = cellSize;
    const padX = cellSize * 0.08;
    const barW = (cellSize - padX * 2) * level;
    const barH = cellSize * 0.48;
    const barY = y0 + (cellSize - barH) / 2;

    // Stepped horizontal block + subtle scanline split for texture
    ctx.fillStyle = `rgba(255, 255, 255, ${0.35 + level * 0.65})`;
    ctx.fillRect(x0 + padX, barY, barW, barH * 0.42);
    ctx.fillRect(x0 + padX, barY + barH * 0.56, barW, barH * 0.42);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uMouse;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float dist = distance(uv, uMouse);
    float wave = sin(dist * 10.0 - uTime * 2.8) * 0.035 * uHover * smoothstep(0.75, 0.0, dist);
    pos.z += wave;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uMouse;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uAccent;
  uniform sampler2D uAtlas;
  uniform float uHasAtlas;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float sampleAtlas(float row, float glyphIndex, vec2 cellUv) {
    float cols = 16.0;
    float rows = 2.0;
    float u = (glyphIndex + clamp(cellUv.x, 0.02, 0.98)) / cols;
    // CanvasTexture has flipY = true: row 0 (top of canvas) is v in [0.5, 1.0]
    float vBase = (rows - 1.0 - row) / rows;
    float v = vBase + clamp(cellUv.y, 0.02, 0.98) / rows;
    return texture2D(uAtlas, vec2(u, v)).r;
  }

  void main() {
    vec2 uv = vUv;
    vec2 dir = uv - uMouse;
    float dist = length(dir);

    // Barrel + ripple viewport distortion on hover
    float ripple = sin(dist * 14.0 - uTime * 3.0) * 0.018 * uHover * smoothstep(0.7, 0.0, dist);
    vec2 warpedUv = uv + normalize(dir + 0.0001) * ripple;

    // Subtle organic flow field
    float flow = sin(warpedUv.x * 3.2 + uTime * 0.45) * cos(warpedUv.y * 2.8 - uTime * 0.35);
    float mixFactor = clamp(warpedUv.y * 0.75 + flow * 0.22 + (1.0 - warpedUv.x) * 0.15, 0.0, 1.0);

    vec3 base = mix(uPrimary, uSecondary, mixFactor);

    // Subtle cursor-following accent glow
    float glow = smoothstep(0.55, 0.0, dist) * (0.14 + 0.24 * uHover);
    vec3 color = mix(base, uAccent, glow);

    if (uHasAtlas > 0.5) {
      // Pass 1: Detailed ASCII grid
      vec2 asciiGrid = vec2(44.0, 46.0);
      vec2 asciiCell = floor(warpedUv * asciiGrid);
      vec2 asciiUv = fract(warpedUv * asciiGrid);
      vec2 asciiCenter = (asciiCell + 0.5) / asciiGrid;

      float cellDist = length(asciiCenter - uMouse);
      float cellFlow = sin(asciiCenter.x * 3.6 + uTime * 0.55) * cos(asciiCenter.y * 3.1 - uTime * 0.4);
      float cellGlow = smoothstep(0.55, 0.0, cellDist) * (0.25 + 0.55 * uHover);
      float shimmer = hash21(asciiCell + floor(uTime * 6.0)) * 0.14 * smoothstep(0.35, 0.0, cellDist) * uHover;
      float asciiLum = clamp(0.28 + cellFlow * 0.28 + cellGlow + shimmer, 0.05, 0.99);
      float asciiIdx = floor(asciiLum * 15.99);
      float asciiMask = sampleAtlas(0.0, asciiIdx, asciiUv);

      // Pass 2: Wider horizontal Blocks grid (Grainrad BLOCKS pass)
      vec2 blockGrid = vec2(22.0, 46.0);
      vec2 blockCell = floor(warpedUv * blockGrid);
      vec2 blockUv = fract(warpedUv * blockGrid);
      vec2 blockCenter = (blockCell + 0.5) / blockGrid;

      float bDist = length(blockCenter - uMouse);
      float bFlow = sin(blockCenter.x * 3.2 + uTime * 0.45) * cos(blockCenter.y * 2.8 - uTime * 0.35);
      float bGlow = smoothstep(0.5, 0.0, bDist) * (0.2 + 0.5 * uHover);
      float blockLum = clamp(0.22 + bFlow * 0.26 + bGlow, 0.05, 0.99);
      float blockIdx = floor(blockLum * 15.99);
      float blockMask = sampleAtlas(1.0, blockIdx, blockUv);

      // Lighten blend mode between Detailed ASCII and Blocks
      float hybridMask = max(asciiMask * 0.95, blockMask * 0.72);
      float strength = 0.26 + 0.34 * uHover + 0.18 * smoothstep(0.45, 0.0, dist) * uHover;
      color = mix(color, uAccent, hybridMask * strength);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function WebGLDistortionCanvas({
  primaryColor,
  secondaryColor,
  accentColor,
  hovered,
  mousePos,
  className = "",
}: WebGLDistortionCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ hovered, mousePos });

  useEffect(() => {
    stateRef.current = { hovered, mousePos };
  }, [hovered, mousePos]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 1.65;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const atlasTexture = createAsciiBlocksAtlas();

      const uniforms = {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uPrimary: { value: new THREE.Color(primaryColor) },
        uSecondary: { value: new THREE.Color(secondaryColor) },
        uAccent: { value: new THREE.Color(accentColor) },
        uAtlas: { value: atlasTexture },
        uHasAtlas: { value: atlasTexture ? 1.0 : 0.0 },
      };

      const geometry = new THREE.PlaneGeometry(2.2, 2.2, 24, 24);
      const material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 400;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const startTime = performance.now();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const elapsed = (performance.now() - startTime) * 0.001;
        uniforms.uTime.value = elapsed;

        const targetHover = stateRef.current.hovered ? 1.0 : 0.0;
        uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.08;

        uniforms.uMouse.value.x +=
          (stateRef.current.mousePos.x - uniforms.uMouse.value.x) * 0.1;
        uniforms.uMouse.value.y +=
          (1.0 - stateRef.current.mousePos.y - uniforms.uMouse.value.y) * 0.1;

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        geometry.dispose();
        material.dispose();
        atlasTexture?.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return;
    }
  }, [primaryColor, secondaryColor, accentColor]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{
        background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
      }}
      aria-hidden="true"
    />
  );
}
