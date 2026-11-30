import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeCrimsonBlob = () => {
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
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.z = 5.65;

    // Brand palette: #030E52, #2E04AB, #AD03FD, #03AEF9
    const ambientLight = new THREE.AmbientLight(0x030e52, 1.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x03aef9, 2.9);
    keyLight.position.set(2.2, 3.0, 3.8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xad03fd, 7.2, 16);
    rimLight.position.set(-3.1, -1.8, 2.4);
    scene.add(rimLight);

    const topSpot = new THREE.PointLight(0x03aef9, 2.6, 14);
    topSpot.position.set(-0.4, 2.7, 3.4);
    scene.add(topSpot);

    const geometry = new THREE.SphereGeometry(1.04, 64, 64);
    const basePositions = new Float32Array(geometry.attributes.position.array);

    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2E04AB"),
      emissive: new THREE.Color("#030E52"),
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 0.92,
      clearcoatRoughness: 0.18,
    });

    const blob = new THREE.Mesh(geometry, material);
    blob.position.y = 0.12;
    scene.add(blob);

    const targetRot = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetRot.y = nx * 0.45;
      targetRot.x = ny * 0.35;
    };

    container.addEventListener("mousemove", handlePointerMove, { passive: true });

    const handleResize = () => {
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId;
    let isVisible = true;

    const deform = (t) => {
      const pos = geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];

        const wave1 = Math.sin(bx * 2.1 + t * 1.15) * Math.cos(by * 1.9 - t * 0.85);
        const wave2 = Math.sin(bz * 2.3 - t * 1.05) * Math.cos(bx * 1.7 + t * 0.75);
        const scale = 1 + 0.14 * wave1 + 0.09 * wave2;

        pos.setXYZ(i, bx * scale, by * scale, bz * scale);
      }
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
    };

    deform(0.8);
    renderer.render(scene, camera);

    const animate = () => {
      if (!isVisible) {
        rafId = undefined;
        return;
      }
      const t = clock.getElapsedTime();
      deform(t);
      blob.rotation.y += (targetRot.y + t * 0.22 - blob.rotation.y) * 0.06;
      blob.rotation.x += (targetRot.x + Math.sin(t * 0.4) * 0.12 - blob.rotation.x) * 0.06;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !prefersReduced && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { rootMargin: "160px" }
    );
    observer.observe(container);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
};

export default ThreeCrimsonBlob;
