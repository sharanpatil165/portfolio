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

    // Crisp editorial micro-grid
    vec2 grid = abs(fract(warpedUv * 8.0 - 0.5) - 0.5) / fwidth(warpedUv * 8.0);
    float line = min(grid.x, grid.y);
    float gridMask = 1.0 - min(line, 1.0);
    color = mix(color, uAccent, gridMask * (0.045 + 0.05 * uHover));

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

      const uniforms = {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uPrimary: { value: new THREE.Color(primaryColor) },
        uSecondary: { value: new THREE.Color(secondaryColor) },
        uAccent: { value: new THREE.Color(accentColor) },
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
