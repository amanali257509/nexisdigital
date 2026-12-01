"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
}

export default function CursorSmoke() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [disableCanvas, setDisableCanvas] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const noHoverQuery = window.matchMedia("(hover: none)");

    const checkShouldDisable = () =>
      reducedMotionQuery.matches ||
      coarsePointerQuery.matches ||
      noHoverQuery.matches;

    if (checkShouldDisable()) {
      setDisableCanvas(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles: Particle[] = [];
    const maxParticles = 65;

    let mouseX = -9999;
    let mouseY = -9999;
    let lastX = -9999;
    let lastY = -9999;
    let isPointerActive = false;

    const spawnSmoke = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.hypot(dx, dy);
      const count = Math.min(3, Math.max(1, Math.floor(speed / 12)));

      for (let i = 0; i < count; i++) {
        const t = (i + 1) / count;
        const px = lastX === -9999 ? x : lastX + dx * t;
        const py = lastY === -9999 ? y : lastY + dy * t;

        // Narrow spread so the trail feels like silky gold ink/smoke
        const spread = 0.45;
        particles.push({
          x: px + (Math.random() - 0.5) * 8,
          y: py + (Math.random() - 0.5) * 8,
          vx: dx * 0.04 + (Math.random() - 0.5) * spread,
          vy: dy * 0.04 + (Math.random() - 0.5) * spread - 0.18,
          radius: 18 + Math.random() * 24,
          alpha: 0.22 + Math.random() * 0.12,
          decay: 0.008 + Math.random() * 0.006,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.02,
        });
      }

      while (particles.length > maxParticles) {
        particles.shift();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isPointerActive) {
        isPointerActive = true;
        lastX = mouseX;
        lastY = mouseY;
      }

      const dx = mouseX - lastX;
      const dy = mouseY - lastY;
      spawnSmoke(mouseX, mouseY, dx, dy);

      lastX = mouseX;
      lastY = mouseY;
    };

    const handlePointerLeave = () => {
      isPointerActive = false;
      lastX = -9999;
      lastY = -9999;
    };

    let rafId = 0;
    let isHidden = document.visibilityState === "hidden";

    const render = () => {
      if (isHidden) return;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient cursor glow when pointer is inside viewport
      if (isPointerActive && mouseX > -100 && mouseY > -100) {
        const cursorGlow = ctx.createRadialGradient(
          mouseX,
          mouseY,
          0,
          mouseX,
          mouseY,
          120
        );
        cursorGlow.addColorStop(0, "rgba(199, 163, 77, 0.10)");
        cursorGlow.addColorStop(0.5, "rgba(199, 163, 77, 0.035)");
        cursorGlow.addColorStop(1, "rgba(199, 163, 77, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw fluid gold smoke particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.radius += 0.45;
        p.alpha -= p.decay;
        p.rotation += p.vr;

        if (p.alpha <= 0.005) {
          particles.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(199, 163, 77, ${p.alpha})`);
        grad.addColorStop(0.45, `rgba(199, 163, 77, ${p.alpha * 0.45})`);
        grad.addColorStop(1, "rgba(199, 163, 77, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isHidden = document.visibilityState === "hidden";
      if (!isHidden) {
        rafId = window.requestAnimationFrame(render);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (!isHidden) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Ambient gold aurora glows for glassmorphism depth */}
      <div
        className="absolute -top-44 right-[-8%] h-[620px] w-[620px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(199,163,77,0.22) 0%, rgba(199,163,77,0) 70%)",
        }}
      />
      <div
        className="absolute top-[42%] left-[-12%] h-[540px] w-[540px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(199,163,77,0.18) 0%, rgba(199,163,77,0) 70%)",
        }}
      />
      <div
        className="absolute bottom-[-15%] right-[12%] h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(199,163,77,0.16) 0%, rgba(199,163,77,0) 70%)",
        }}
      />

      {!disableCanvas && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}
