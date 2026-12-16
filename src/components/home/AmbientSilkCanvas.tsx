import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

export const AmbientSilkCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 3 + (i % 4) * 2.5,
      vx: ((i % 2 === 0 ? 1 : -1) * 0.00018) * ((i % 3) + 1),
      vy: -0.00012 * ((i % 2) + 1),
      alpha: 0.14 + (i % 4) * 0.05,
    }));

    let time = 0;

    const drawFrame = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Soft translucent silver-blue silk ribbon waves
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = height * (0.36 + layer * 0.16);
        const amp = 28 + layer * 14;
        ctx.moveTo(0, height);
        for (let px = 0; px <= width; px += 24) {
          const wave =
            Math.sin((px / Math.max(width, 1)) * Math.PI * 2.2 + time + layer * 1.1) * amp +
            Math.cos((px / Math.max(width, 1)) * Math.PI * 1.3 - time * 0.7) * 16;
          ctx.lineTo(px, baseY + wave);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - amp, width, height);
        if (layer === 0) {
          grad.addColorStop(0, "rgba(239, 246, 255, 0.55)");
          grad.addColorStop(1, "rgba(219, 234, 254, 0.25)");
        } else if (layer === 1) {
          grad.addColorStop(0, "rgba(238, 242, 255, 0.48)");
          grad.addColorStop(1, "rgba(219, 234, 254, 0.18)");
        } else {
          grad.addColorStop(0, "rgba(255, 255, 255, 0.6)");
          grad.addColorStop(1, "rgba(239, 246, 255, 0.3)");
        }
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Gentle depth-of-field floating particles
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        const cx = p.x * width;
        const cy = p.y * height;
        const rad = ctx.createRadialGradient(cx, cy, 0, cx, cy, p.r * 3.5);
        rad.addColorStop(0, `rgba(37, 99, 235, ${p.alpha})`);
        rad.addColorStop(1, "rgba(219, 234, 254, 0)");
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(cx, cy, p.r * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
};
