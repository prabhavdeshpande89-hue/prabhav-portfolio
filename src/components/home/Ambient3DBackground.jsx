import { useEffect, useRef } from "react";

const FIELD_DEPTH = 900;
const FOCAL_LENGTH = 560;
const LINK_DISTANCE = 175;

function createNodes(count) {
  const nodes = [];
  for (let i = 0; i < count; i += 1) {
    // Spread softly in 3D space with a calm corridor near the center text
    const angle = (i * 2.39996) % (Math.PI * 2);
    const radius = 0.22 + Math.sqrt((i + 0.5) / count) * 0.85;
    nodes.push({
      x: Math.cos(angle) * radius * 680 + (Math.random() - 0.5) * 160,
      y: Math.sin(angle) * radius * 430 + (Math.random() - 0.5) * 140,
      z: Math.random() * FIELD_DEPTH - FIELD_DEPTH / 2,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.14,
      vz: (Math.random() - 0.5) * 0.22,
      size: 1.15 + Math.random() * 1.65,
      tint: i % 5 === 0 ? "sky" : "cyan",
    });
  }
  return nodes;
}

function Ambient3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReduced = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let nodes = [];

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let rotY = 0;
    let rotX = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width <= 768 ? 30 : 54;
      if (nodes.length !== targetCount) {
        nodes = createNodes(targetCount);
      }
    };

    const drawWireRing = (cx, cy, radius, tiltX, tiltY, alpha) => {
      const segments = 64;
      ctx.beginPath();
      for (let i = 0; i <= segments; i += 1) {
        const theta = (i / segments) * Math.PI * 2;
        const rx = Math.cos(theta) * radius;
        const ry = Math.sin(theta) * radius;
        const rz = 0;

        // Rotate around X then Y
        const y1 = ry * Math.cos(tiltX) - rz * Math.sin(tiltX);
        const z1 = ry * Math.sin(tiltX) + rz * Math.cos(tiltX);
        const x2 = rx * Math.cos(tiltY) + z1 * Math.sin(tiltY);
        const z2 = -rx * Math.sin(tiltY) + z1 * Math.cos(tiltY);

        const scale = FOCAL_LENGTH / (FOCAL_LENGTH + z2 + 320);
        const sx = cx + x2 * scale;
        const sy = cy + y1 * scale;

        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer parallax
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      if (!prefersReduced) {
        rotY = time * 0.00008 + pointer.x * 0.16;
        rotX = Math.sin(time * 0.00005) * 0.06 + pointer.y * 0.1;
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cx = width * 0.5;
      const cy = height * 0.48;

      // Subtle floating 3D geometric rings in background depth
      const ringBase = Math.min(width, height);
      drawWireRing(
        width * 0.78 + pointer.x * 16,
        height * 0.36 + pointer.y * 12,
        ringBase * 0.34,
        1.12 + rotX * 0.5,
        0.35 + rotY * 0.8,
        0.115
      );
      drawWireRing(
        width * 0.16 - pointer.x * 12,
        height * 0.78 - pointer.y * 10,
        ringBase * 0.28,
        1.25 - rotX * 0.4,
        -0.5 + rotY * 0.6,
        0.085
      );

      // Update & project 3D nodes
      const projected = [];
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];

        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;

          if (n.x > 740 || n.x < -740) n.vx *= -1;
          if (n.y > 490 || n.y < -490) n.vy *= -1;
          if (n.z > FIELD_DEPTH / 2 || n.z < -FIELD_DEPTH / 2) n.vz *= -1;
        }

        // Rotate Y then X
        const rx = n.x * cosY + n.z * sinY;
        const rz1 = -n.x * sinY + n.z * cosY;
        const ry = n.y * cosX - rz1 * sinX;
        const rz = n.y * sinX + rz1 * cosX;

        const zDist = rz + FIELD_DEPTH * 0.78;
        if (zDist <= 60) continue;

        const scale = FOCAL_LENGTH / zDist;
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          continue;
        }

        const depthAlpha = Math.max(0.08, Math.min(0.62, 1 - zDist / 1150));
        projected.push({ sx, sy, scale, depthAlpha, node: n });
      }

      // Draw subtle depth-faded constellation links
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j += 1) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);

          if (dist < LINK_DISTANCE) {
            const strength = 1 - dist / LINK_DISTANCE;
            const alpha =
              strength * Math.min(a.depthAlpha, b.depthAlpha) * 0.34;
            if (alpha > 0.012) {
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
              ctx.stroke();
            }
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        const radius = Math.max(0.9, p.node.size * p.scale * 1.4);
        const color =
          p.node.tint === "sky"
            ? `rgba(56, 189, 248, ${(p.depthAlpha * 0.72).toFixed(3)})`
            : `rgba(34, 211, 238, ${(p.depthAlpha * 0.72).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const tick = (time) => {
      renderFrame(time);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / width - 0.5) * 2;
      pointer.targetY = (e.clientY / height - 0.5) * 2;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (!prefersReduced && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (event) => {
      prefersReduced = event.matches;
      if (prefersReduced && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        renderFrame(0);
      } else if (!prefersReduced && rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    renderFrame(0);

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <>
      <div className="home-ambient-glow" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className="home-canvas-bg"
        aria-hidden="true"
      />
    </>
  );
}

export default Ambient3DBackground;
