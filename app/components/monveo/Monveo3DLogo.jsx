"use client";

import { useEffect, useRef, useState } from "react";

export default function Monveo3DLogo() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [shouldMount3d, setShouldMount3d] = useState(false);

  const rotRef = useRef({ x: 0.14, y: -0.35, vx: 0, vy: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount3d(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldMount3d || !canvasRef.current) return;

    let disposed = false;
    let raf = 0;
    let renderer = null;
    let pmrem = null;
    let envTarget = null;
    let scene = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
        const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
        if (disposed || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const width = canvas.clientWidth || 140;
        const height = canvas.clientHeight || 100;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;

        scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
        camera.position.set(0, 0, 3.8);

        pmrem = new THREE.PMREMGenerator(renderer);
        envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = envTarget.texture;

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
        keyLight.position.set(2.5, 3, 4);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xd4d4d8, 1.4);
        rimLight.position.set(-3, -1.5, -2.5);
        scene.add(rimLight);

        const pivot = new THREE.Group();
        scene.add(pivot);

        const loader = new GLTFLoader();
        loader.load(
          "/assets/exploration/final-cta/oslevo-dark-glossy-v2.glb",
          (gltf) => {
            if (disposed) return;
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);

            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scale = 1.85 / maxDim;
            model.scale.setScalar(scale);
            model.position.sub(center.multiplyScalar(scale));

            pivot.add(model);
            setLoaded(true);

            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const animate = () => {
              if (disposed) return;
              const r = rotRef.current;
              if (!dragRef.current.active) {
                r.x += r.vx;
                r.y += r.vy;
                r.vx *= 0.92;
                r.vy *= 0.92;
                if (!reducedMotion && Math.abs(r.vy) < 0.002) {
                  r.y += 0.0045;
                }
              }
              pivot.rotation.x = Math.max(-0.9, Math.min(0.9, r.x));
              pivot.rotation.y = r.y;
              renderer.render(scene, camera);
              raf = requestAnimationFrame(animate);
            };
            animate();
          },
          undefined,
          () => {
            setLoaded(false);
          }
        );
      } catch {
        setLoaded(false);
      }
    };

    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (envTarget) envTarget.dispose();
      if (pmrem) pmrem.dispose();
      if (scene) {
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => m.dispose());
          }
        });
      }
      if (renderer) renderer.dispose();
    };
  }, [shouldMount3d]);

  const onPointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.y += dx * 0.012;
    rotRef.current.x += dy * 0.012;
    rotRef.current.vy = dx * 0.003;
    rotRef.current.vx = dy * 0.003;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotRef.current.vy -= 0.08;
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotRef.current.vy += 0.08;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      rotRef.current.vx -= 0.06;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      rotRef.current.vx += 0.06;
    }
  };

  return (
    <div
      ref={wrapRef}
      className="monveo-logo-3d-wrap"
      role="img"
      tabIndex={0}
      aria-label="Baseec Tech 3D logo. Use mouse, touch or arrow keys to move."
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <img
        src="/assets/exploration/final-cta/logo-poster.webp"
        alt=""
        className="monveo-logo-3d-poster"
        style={loaded ? { opacity: 0, pointerEvents: "none" } : undefined}
        loading="lazy"
      />
      <canvas ref={canvasRef} className="monveo-logo-3d-canvas" aria-hidden="true" />
    </div>
  );
}
