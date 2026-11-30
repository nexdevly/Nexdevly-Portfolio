import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      value += amp * noise(p);
      p = rot * p * 2.03;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 mouseOffset = (uMouse - 0.5) * 0.35;
    p += mouseOffset * 0.2;
    p.y -= uScroll * 0.14;

    float t = uTime * 0.09;

    vec2 q = vec2(
      fbm(p * 1.4 + vec2(t * 0.65, -t * 0.35)),
      fbm(p * 1.4 + vec2(5.2 - t * 0.45, 1.3 + t * 0.55))
    );

    vec2 r = vec2(
      fbm(p * 1.8 + 2.3 * q + vec2(1.7, 9.2) + t * 0.4),
      fbm(p * 1.8 + 2.3 * q + vec2(8.3, 2.8) - t * 0.3)
    );

    float f = fbm(p * 1.35 + 2.0 * r);

    // Exact NexDevly Logo Palette: #030E52 navy, #2E04AB indigo, #AD03FD violet, #03AEF9 cyan
    vec3 colBase = vec3(0.012, 0.024, 0.078);
    vec3 colNavy = vec3(0.012, 0.055, 0.322);
    vec3 colIndigo = vec3(0.180, 0.016, 0.671);
    vec3 colCyan = vec3(0.012, 0.682, 0.976);
    vec3 colViolet = vec3(0.678, 0.012, 0.992);

    // Keep left side deep obsidian-navy; let curling #2E04AB / #AD03FD / #03AEF9 smoke flow right
    float rightBias = smoothstep(0.28, 0.75, uv.x);
    float topRightSmoke = smoothstep(0.68, 0.98, uv.y) * smoothstep(0.32, 0.80, uv.x);
    float regionBias = max(rightBias, topRightSmoke * 0.72);

    float f2 = fbm(p * 2.1 - 2.6 * r + vec2(t * 0.3, t * 0.5));
    float wispPrimary = pow(clamp(1.0 - abs(2.0 * f - 1.0), 0.0, 1.0), 2.35);
    float wispSecondary = pow(clamp(1.0 - abs(2.0 * f2 - 1.0), 0.0, 1.0), 3.0);
    float bodySmoke = smoothstep(0.44, 0.88, f) * 0.52;

    vec3 color = mix(colBase, colNavy, bodySmoke * regionBias);
    color = mix(color, colIndigo, wispPrimary * (0.04 + 0.58 * regionBias));
    color = mix(color, colViolet, wispPrimary * (1.0 - uv.y) * 0.24 * regionBias);
    color += colCyan * wispSecondary * wispPrimary * (0.03 + 0.40 * regionBias);

    // Subtle mouse-reactive #03AEF9 cyan glow inside smoke tendrils
    float mouseDist = length((uv - uMouse) * vec2(aspect, 1.0));
    float mouseGlow = exp(-mouseDist * 3.4) * 0.16 * (wispPrimary + 0.22);
    color += colCyan * mouseGlow;

    // Subtle #2E04AB -> #03AEF9 studio rim behind the right-center arch
    float archGlow = exp(-length((uv - vec2(0.64, 0.48)) * vec2(aspect, 1.0)) * 2.2) * 0.09;
    color += mix(colIndigo, colCyan, 0.5) * archGlow;

    // Tiny floating #03AEF9 dust specs (mainly on smoky right side)
    vec2 dustGrid = uv * vec2(26.0 * aspect, 26.0) + vec2(t * 0.5, -t * 1.2);
    float dustSeed = hash(floor(dustGrid));
    float dust = smoothstep(0.99, 1.0, dustSeed) * smoothstep(0.22, 0.02, length(fract(dustGrid) - 0.5));
    color += colCyan * dust * (0.10 + 0.24 * regionBias);

    float vignette = smoothstep(1.32, 0.24, length((uv - 0.5) * vec2(aspect * 0.9, 1.0)));
    color *= mix(0.52, 1.0, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

const ThreeSmokeBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uMouse: { value: new THREE.Vector2(0.62, 0.54) },
      uScroll: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = { x: 0.62, y: 0.54 };

    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleScroll = () => {
      uniforms.uScroll.value =
        window.scrollY / Math.max(document.body.scrollHeight, 1);
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    if (prefersReduced) {
      renderer.render(scene, camera);
    }

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!prefersReduced) {
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.04;
        uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.04;
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      }
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at 65% 40%, rgba(46, 4, 171, 0.45), rgba(3, 14, 82, 0.52) 42%, #030614 75%)",
      }}
    />
  );
};

export default ThreeSmokeBackground;
