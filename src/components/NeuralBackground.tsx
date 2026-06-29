"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulse: number;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const glow = glowRef.current;
    if (!canvas || !glow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pointer = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      active: false,
      radius: 52,
    };

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let sparks: Spark[] = [];
    const cutLinks = new Map<string, number>();
    let lastFrame = performance.now();
    let rafId = 0;

    function createNode(): Node {
      const speed = 0.16 + Math.random() * 0.36;
      const angle = Math.random() * Math.PI * 2;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.4 + Math.random() * 2.1,
        pulse: Math.random() * Math.PI * 2,
      };
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 760 ? 46 : 84;
      if (nodes.length === 0) {
        nodes = Array.from({ length: targetCount }, createNode);
      } else if (nodes.length < targetCount) {
        nodes.push(
          ...Array.from({ length: targetCount - nodes.length }, createNode)
        );
      } else if (nodes.length > targetCount) {
        nodes = nodes.slice(0, targetCount);
      }
    }

    function linkKey(a: number, b: number) {
      return a < b ? `${a}:${b}` : `${b}:${a}`;
    }

    function distanceToSegment(
      px: number,
      py: number,
      ax: number,
      ay: number,
      bx: number,
      by: number
    ) {
      const dx = bx - ax;
      const dy = by - ay;
      const lengthSq = dx * dx + dy * dy;
      if (lengthSq === 0)
        return { distance: Math.hypot(px - ax, py - ay), x: ax, y: ay };
      const t = clamp(((px - ax) * dx + (py - ay) * dy) / lengthSq, 0, 1);
      const x = ax + t * dx;
      const y = ay + t * dy;
      return { distance: Math.hypot(px - x, py - y), x, y };
    }

    function addSparks(x: number, y: number) {
      for (let i = 0; i < 5; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * 2.2;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: Math.random() > 0.5 ? "#57efff" : "#ff5ea8",
        });
      }
    }

    function drawBackground(now: number) {
      const dt = Math.min(32, now - lastFrame);
      lastFrame = now;

      ctx!.clearRect(0, 0, width, height);
      ctx!.fillStyle = "#090411";
      ctx!.fillRect(0, 0, width, height);

      const maxDistance = width < 760 ? 118 : 152;
      const cutDuration = 1500;

      nodes.forEach((node) => {
        node.x += node.vx * dt * 0.06;
        node.y += node.vy * dt * 0.06;
        node.pulse += dt * 0.003;

        if (node.x < -20) node.x = width + 20;
        if (node.x > width + 20) node.x = -20;
        if (node.y < -20) node.y = height + 20;
        if (node.y > height + 20) node.y = -20;
      });

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i];
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > maxDistance) continue;

          const key = linkKey(i, j);
          const cutAt = cutLinks.get(key);
          if (cutAt && now - cutAt < cutDuration) {
            continue;
          }
          if (cutAt) cutLinks.delete(key);

          if (pointer.active) {
            const hit = distanceToSegment(
              pointer.x,
              pointer.y,
              a.x,
              a.y,
              b.x,
              b.y
            );
            if (hit.distance < pointer.radius) {
              cutLinks.set(key, now);
              addSparks(hit.x, hit.y);
              continue;
            }
          }

          const alpha = (1 - distance / maxDistance) * 0.34;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.strokeStyle = `rgba(160, 112, 255, ${alpha})`;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        }
      }

      nodes.forEach((node) => {
        const pulse = 0.5 + Math.sin(node.pulse) * 0.5;
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, node.r + pulse * 0.7, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(87, 239, 255, ${0.45 + pulse * 0.35})`;
        ctx!.fill();
      });

      sparks = sparks.filter((spark) => spark.life > 0.02);
      sparks.forEach((spark) => {
        spark.x += spark.vx * dt * 0.08;
        spark.y += spark.vy * dt * 0.08;
        spark.life *= 0.92;
        ctx!.beginPath();
        ctx!.arc(spark.x, spark.y, 2.4 * spark.life, 0, Math.PI * 2);
        ctx!.fillStyle =
          spark.color === "#57efff"
            ? `rgba(87, 239, 255, ${spark.life})`
            : `rgba(255, 94, 168, ${spark.life})`;
        ctx!.fill();
      });

      rafId = requestAnimationFrame(drawBackground);
    }

    function handlePointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      glow!.style.opacity = "1";
      glow!.style.left = `${pointer.x}px`;
      glow!.style.top = `${pointer.y}px`;
    }

    function handlePointerLeave() {
      pointer.active = false;
      glow!.style.opacity = "0";
    }

    const tiltCards = Array.from(
      document.querySelectorAll<HTMLElement>(".tilt-card")
    );
    const tiltHandlers: Array<() => void> = [];
    tiltCards.forEach((card) => {
      const onMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 7}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
        card.style.setProperty("--shine-x", `${x * 100}%`);
        card.style.setProperty("--shine-y", `${y * 100}%`);
      };
      const onLeave = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--shine-x", "50%");
        card.style.setProperty("--shine-y", "20%");
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      tiltHandlers.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
    });

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    rafId = requestAnimationFrame(drawBackground);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      tiltHandlers.forEach((off) => off());
    };
  }, []);

  return (
    <>
      <canvas id="neural-bg" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
    </>
  );
}
