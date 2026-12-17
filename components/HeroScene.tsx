"use client";

import { useEffect, useRef } from "react";
import type * as THREE from "three";
import { useInViewport } from "./useInViewport";

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    void import("three")
      .then((three) => {
        if (cancelled) return;
        dispose = createHeroScene(three, container);
      })
      .catch((error: unknown) => {
        if (!cancelled) console.error("Failed to load the decorative hero scene:", error);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [inView]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute right-[2vw] top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 lg:block xl:right-[5vw] xl:h-[480px] xl:w-[480px]"
    />
  );
}

function createHeroScene(
  three: typeof import("three"),
  container: HTMLDivElement
): (() => void) | undefined {
  const width = container.clientWidth;
  const height = container.clientHeight;
  if (width === 0 || height === 0) return;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new three.WebGLRenderer({ antialias: true, alpha: true });
  } catch (error) {
    console.warn("WebGL is unavailable for the decorative hero scene:", error);
    return;
  }

  const scene = new three.Scene();
  const camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.z = 6;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  const outerGeometry = new three.IcosahedronGeometry(2.1, 0);
  const outerMaterial = new three.MeshBasicMaterial({
    color: 0xc8102e,
    wireframe: true,
    transparent: true,
    opacity: 0.5,
  });
  const outer = new three.Mesh(outerGeometry, outerMaterial);
  scene.add(outer);

  const innerGeometry = new three.OctahedronGeometry(1.05, 0);
  const innerMaterial = new three.MeshBasicMaterial({
    color: 0xc9a227,
    wireframe: true,
    transparent: true,
    opacity: 0.85,
  });
  const inner = new three.Mesh(innerGeometry, innerMaterial);
  scene.add(inner);

  let targetX = 0;
  let targetY = 0;
  const onMouseMove = (e: MouseEvent) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener("mousemove", onMouseMove);

  let isPageVisible = document.visibilityState === "visible";
  const onVisibilityChange = () => {
    isPageVisible = document.visibilityState === "visible";
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  const timer = new three.Timer();
  let frameId = 0;

  function animate() {
    frameId = requestAnimationFrame(animate);
    if (!isPageVisible) return;

    timer.update();
    const t = timer.getElapsed();
    outer.rotation.y = t * 0.15 + targetX * 0.3;
    outer.rotation.x = t * 0.08 + targetY * 0.2;
    inner.rotation.y = -t * 0.3;
    inner.rotation.x = t * 0.22;

    renderer.render(scene, camera);
  }
  animate();

  const onResize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(frameId);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    outerGeometry.dispose();
    outerMaterial.dispose();
    innerGeometry.dispose();
    innerMaterial.dispose();
    renderer.dispose();
    if (renderer.domElement.parentElement === container) {
      container.removeChild(renderer.domElement);
    }
  };
}
