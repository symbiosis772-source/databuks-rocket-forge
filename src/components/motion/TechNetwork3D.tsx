import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface TechNetwork3DProps {
  className?: string;
  variant?: "hero" | "ai";
}

export const TechNetwork3D: React.FC<TechNetwork3DProps> = ({
  className = "",
  variant = "hero",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = Math.max(container.clientWidth || 280, 120);
    const height = Math.max(container.clientHeight || 200, 120);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = variant === "hero" ? 5.2 : 5.6;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Sculptural core wireframe matching DataBuks ink palette
    const coreGeo =
      variant === "hero"
        ? new THREE.IcosahedronGeometry(1.35, 1)
        : new THREE.OctahedronGeometry(1.4, 2);
    const coreEdges = new THREE.EdgesGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x2c4f9e, // --ll-ink-you cobalt
      transparent: true,
      opacity: 0.72,
    });
    const coreMesh = new THREE.LineSegments(coreEdges, coreMat);
    rootGroup.add(coreMesh);

    // Inner solid facet core (soft warm paper/ink contrast)
    const innerGeo = new THREE.IcosahedronGeometry(0.72, 0);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xdf6b3c, // --ll-marker terracotta
      transparent: true,
      opacity: 0.85,
    });
    const innerMesh = new THREE.LineSegments(innerEdges, innerMat);
    rootGroup.add(innerMesh);

    // Two tilted orbital rings suggesting connected systems
    const ringGeo1 = new THREE.TorusGeometry(1.82, 0.016, 12, 72);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x2a2420,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.05, 0.012, 12, 72);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x4aa8e8,
      transparent: true,
      opacity: 0.55,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.42;
    rootGroup.add(ring2);

    // Spatial node vertices & data points
    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const blueNodeMat = new THREE.MeshBasicMaterial({ color: 0x2c4f9e });
    const markerNodeMat = new THREE.MeshBasicMaterial({ color: 0xdf6b3c });

    const orbitNodes: THREE.Mesh[] = [];
    const nodeCount = 12;
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i + 1) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      const radius = 1.62 + (i % 3) * 0.18;
      const node = new THREE.Mesh(nodeGeo, i % 3 === 0 ? markerNodeMat : blueNodeMat);
      node.position.set(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );
      rootGroup.add(node);
      orbitNodes.push(node);
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth || 280, 120);
      const h = Math.max(container.clientHeight || 200, 120);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = prefersReduced ? 0 : clock.getElapsedTime();
      coreMesh.rotation.y = t * 0.28;
      coreMesh.rotation.x = t * 0.14;
      innerMesh.rotation.y = -t * 0.42;
      innerMesh.rotation.z = t * 0.2;
      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.14;

      // Subtle smooth damping toward pointer tilt
      rootGroup.rotation.y += (pointerX - rootGroup.rotation.y) * 0.04;
      rootGroup.rotation.x += (pointerY - rootGroup.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      io.disconnect();
      ro.disconnect();
      coreGeo.dispose();
      coreEdges.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      blueNodeMat.dispose();
      markerNodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`w-full h-full select-none pointer-events-none ${className}`}
    />
  );
};

export default TechNetwork3D;
