"use client";

import { useEffect, useRef } from "react";

interface SignalNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  warm: boolean;
}

export function SignalBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = {
      x: width * 0.72,
      y: height * 0.32,
      targetX: width * 0.72,
      targetY: height * 0.32,
      active: false,
    };

    const createNodes = (w: number, h: number): SignalNode[] => {
      const count = Math.max(20, Math.min(44, Math.floor((w * h) / 36000)));
      const list: SignalNode[] = [];
      for (let i = 0; i < count; i += 1) {
        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = 0.14 + ((i * 19) % 10) * 0.02;
        list.push({
          x: ((i * 137.5) % 100) * 0.01 * w,
          y: ((i * 73.1 + 17) % 100) * 0.01 * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 5 === 0 ? 2.1 : 1.35,
          phase: i * 0.7,
          warm: i % 6 === 0,
        });
      }
      return list;
    };

    let nodes = createNodes(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
    };

    resize();

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00042;
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer tracking
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Subtle cursor-following ambient aura
      const glowRadius = Math.min(width, height) * 0.44;
      const grad = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        glowRadius,
      );
      grad.addColorStop(0, pointer.active ? "rgba(52, 211, 153, 0.095)" : "rgba(52, 211, 153, 0.055)");
      grad.addColorStop(0.5, "rgba(16, 185, 129, 0.025)");
      grad.addColorStop(1, "rgba(7, 11, 10, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Layered drifting topographic signal waves
      const waveCount = 7;
      for (let wIdx = 0; wIdx < waveCount; wIdx += 1) {
        const yBase = height * (0.14 + wIdx * 0.13);
        const amp = 18 + wIdx * 4.5;
        const freq = 0.0022 + wIdx * 0.00028;
        ctx.beginPath();
        for (let x = -20; x <= width + 20; x += 28) {
          const dx = x - pointer.x;
          const dy = yBase - pointer.y;
          const dist = Math.hypot(dx, dy);
          const ripple = dist < 240 ? Math.cos((dist / 240) * Math.PI * 0.5) * 14 : 0;
          const y =
            yBase +
            Math.sin(x * freq + t * (1.1 + wIdx * 0.14) + wIdx * 1.3) * amp +
            Math.cos(x * freq * 0.52 - t * 0.8 + wIdx) * (amp * 0.45) -
            ripple;
          if (x === -20) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle =
          wIdx % 3 === 0
            ? "rgba(52, 211, 153, 0.095)"
            : wIdx === 4
              ? "rgba(245, 185, 113, 0.065)"
              : "rgba(148, 197, 173, 0.048)";
        ctx.lineWidth = wIdx % 3 === 0 ? 1.15 : 0.85;
        ctx.stroke();
      }

      // Drifting telemetry constellation nodes & faint links
      const linkDist = Math.min(180, Math.max(120, width * 0.12));

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 18 && dist < 200) {
              n.x += (dx / dist) * 0.14;
              n.y += (dy / dist) * 0.14;
            }
          }

          if (n.x < -30) n.x = width + 30;
          if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30;
          if (n.y > height + 30) n.y = -30;
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.warm || b.warm
                ? `rgba(245, 185, 113, ${alpha * 0.72})`
                : `rgba(52, 211, 153, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const pulse = reducedMotion ? 0.65 : 0.45 + 0.55 * Math.sin(t * 3.1 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.warm
          ? `rgba(245, 185, 113, ${0.26 + pulse * 0.4})`
          : `rgba(52, 211, 153, ${0.24 + pulse * 0.42})`;
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (!document.hidden && !reducedMotion) {
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      drawFrame(performance.now());
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame(0);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div className="bg-aurora bg-aurora-one" />
      <div className="bg-aurora bg-aurora-two" />
      <div className="bg-grid" />
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className="bg-vignette" />
    </div>
  );
}
