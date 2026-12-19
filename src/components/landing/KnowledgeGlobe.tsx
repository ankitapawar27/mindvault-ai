"use client";

import { useEffect, useRef } from "react";
import FloatingDocuments from "./FloatingDocuments";

interface Point {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  phase: number;
}

export default function KnowledgeGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let rotation = 0;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const colors = [
      "#a855f7",
      "#c084fc",
      "#22d3ee",
      "#818cf8",
      "#e879f9",
      "#60a5fa",
    ];

    const points: Point[] = [];
    const connections: [number, number][] = [];

    const totalPoints = 95;

    // Generate spherical node positions

    for (let i = 0; i < totalPoints; i++) {
      const y = 1 - (i / (totalPoints - 1)) * 2;

      const radius = Math.sqrt(1 - y * y);

      const angle = Math.PI * (3 - Math.sqrt(5)) * i;

      points.push({
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        size: Math.random() * 3.2 + 1.8,
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Connect nearby nodes

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];

        const distance = Math.hypot(
          a.x - b.x,
          a.y - b.y,
          a.z - b.z
        );

        if (distance < 0.49) {
          connections.push([i, j]);
        }
      }
    }

    // Background particles

    const particles = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.5 + 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    function resize() {
      if (!canvas || !ctx) return;

      const rect = canvas.getBoundingClientRect();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function handleMouseMove(event: PointerEvent) {
      if (!canvas || reducedMotion.matches) return;

      const rect = canvas.getBoundingClientRect();

      mouseX = (event.clientX - rect.left) / rect.width - 0.5;
      mouseY = (event.clientY - rect.top) / rect.height - 0.5;
    }

    function handleMouseLeave() {
      mouseX = 0;
      mouseY = 0;
    }

    let previousTime = 0;

    function animate(timestamp: number) {
      if (!ctx) return;

      const delta = previousTime
        ? Math.min(timestamp - previousTime, 50)
        : 0;

      previousTime = timestamp;

      const time = reducedMotion.matches ? 0 : timestamp * 0.001;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height * 0.47;

      const globeRadius = Math.min(width, height) * 0.36;

      if (globeRadius <= 0) {
        frameId = requestAnimationFrame(animate);
        return;
      }

      if (!reducedMotion.matches) {
        rotation += delta * 0.00016;
      }

      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      // Draw background particles

      particles.forEach((particle) => {
        const opacity =
          0.2 + Math.sin(time * 1.5 + particle.phase) * 0.15;

        ctx.beginPath();

        ctx.arc(
          particle.x * width,
          particle.y * height,
          particle.size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(167,139,250,${opacity})`;
        ctx.fill();
      });

      // Globe ambient lighting

      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        globeRadius * 1.4
      );

      glow.addColorStop(0, "rgba(124,58,237,0.15)");
      glow.addColorStop(0.65, "rgba(109,40,217,0.09)");
      glow.addColorStop(1, "rgba(109,40,217,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Neon light beneath the globe

      ctx.save();

      ctx.translate(centerX, centerY + globeRadius * 1.12);
      ctx.scale(1, 0.12);

      const groundGlow = ctx.createRadialGradient(
        0,
        0,
        0,
        0,
        0,
        globeRadius
      );

      groundGlow.addColorStop(0, "rgba(192,132,252,0.85)");
      groundGlow.addColorStop(0.3, "rgba(139,92,246,0.45)");
      groundGlow.addColorStop(1, "rgba(109,40,217,0)");

      ctx.fillStyle = groundGlow;

      ctx.beginPath();
      ctx.arc(0, 0, globeRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Orbital rings

      for (let i = 0; i < 3; i++) {
        ctx.save();

        ctx.translate(centerX, centerY);

        ctx.rotate(
          (i - 1) * 0.48 + Math.sin(time * 0.25 + i) * 0.08
        );

        ctx.beginPath();

        ctx.ellipse(
          0,
          0,
          globeRadius * (1.18 + i * 0.06),
          globeRadius * (0.36 + i * 0.06),
          0,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          i === 1
            ? "rgba(34,211,238,0.24)"
            : "rgba(168,85,247,0.36)";

        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Moving orbital lights

        const orbitAngle = time * (0.35 + i * 0.08) + i * 2;

        const orbitX =
          Math.cos(orbitAngle) * globeRadius * (1.18 + i * 0.06);

        const orbitY =
          Math.sin(orbitAngle) * globeRadius * (0.36 + i * 0.06);

        ctx.beginPath();
        ctx.arc(orbitX, orbitY, 2.8, 0, Math.PI * 2);

        ctx.fillStyle = i === 1 ? "#22d3ee" : "#c084fc";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 15;
        ctx.fill();

        ctx.restore();
      }

      // Rotate and project 3D points onto the canvas

      const projected = points.map((point) => {
        const angleY = rotation + currentX * 1.4;
        const angleX = -0.18 + currentY * 0.9;

        const x =
          point.x * Math.cos(angleY) -
          point.z * Math.sin(angleY);

        const z =
          point.x * Math.sin(angleY) +
          point.z * Math.cos(angleY);

        const y =
          point.y * Math.cos(angleX) -
          z * Math.sin(angleX);

        const finalZ =
          point.y * Math.sin(angleX) +
          z * Math.cos(angleX);

        const perspective = 3.8 / (3.8 - finalZ);

        return {
          x: centerX + x * globeRadius * perspective,
          y: centerY + y * globeRadius * perspective,
          z: finalZ,
          size: point.size * perspective,
          color: point.color,
          phase: point.phase,
        };
      });

      // Draw interconnected lines

      connections.forEach(([i, j]) => {
        const a = projected[i];
        const b = projected[j];

        const depth = ((a.z + b.z) / 2 + 1) / 2;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);

        ctx.strokeStyle = `rgba(
  165, 115, 255, ${0.16 + depth * 0.62}
)`;

        ctx.lineWidth = 0.5 + depth * 0.7;

        ctx.stroke();
      });

      // Draw glowing nodes

      const sortedPoints = [...projected].sort(
        (a, b) => a.z - b.z
      );

      sortedPoints.forEach((point) => {
        const depth = (point.z + 1) / 2;

        const pulse =
          1 + Math.sin(time * 2 + point.phase) * 0.18;

        const size = point.size * pulse;

        ctx.save();

        ctx.globalAlpha = 0.35 + depth * 0.65;

        ctx.shadowColor = point.color;
        ctx.shadowBlur = 18 + depth * 22;

        ctx.beginPath();

        ctx.arc(
          point.x,
          point.y,
          size,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = point.color;
        ctx.fill();

        // Bright inner core

        ctx.beginPath();

        ctx.arc(
          point.x,
          point.y,
          size * 0.52,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.restore();
      });

      if (!reducedMotion.matches) {
        frameId = requestAnimationFrame(animate);
      }
    }

    function restart() {
      cancelAnimationFrame(frameId);
      previousTime = 0;
      resize();
      frameId = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(restart);

    observer.observe(canvas);

    canvas.addEventListener("pointermove", handleMouseMove);
    canvas.addEventListener("pointerleave", handleMouseLeave);

    reducedMotion.addEventListener("change", restart);

    restart();

    return () => {
      cancelAnimationFrame(frameId);

      observer.disconnect();

      canvas.removeEventListener("pointermove", handleMouseMove);
      canvas.removeEventListener("pointerleave", handleMouseLeave);

      reducedMotion.removeEventListener("change", restart);
    };
  }, []);

  return (
  <div
    className="relative aspect-square w-full
    max-w-[620px] lg:max-w-[min(620px,74svh)]"
  >
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />

    <FloatingDocuments />
  </div>
);
}