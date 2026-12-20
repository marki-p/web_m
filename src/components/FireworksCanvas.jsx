import React, { useEffect, useRef } from "react";

const PALETTES = {
  stage1: [
    "#3ECF8E",
    "#6EE7B7",
    "#FACC15",
    "#38BDF8",
    "#A855F7",
    "#FAFAFA",
  ],
  stage2: [
    "#FF2E63",
    "#FF8A00",
    "#FACC15",
    "#D946EF",
    "#FB7185",
    "#FAFAFA",
  ],
};

const FireworksCanvas = ({ variant = "stage1" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const palette = PALETTES[variant] || PALETTES.stage1;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    const warpStars = Array.from({ length: variant === "stage1" ? 90 : 55 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 260;
      return {
        angle,
        dist,
        speed: 5 + Math.random() * 14,
        color: palette[Math.floor(Math.random() * palette.length)],
        width: 1.5 + Math.random() * 2,
      };
    });

    const spawnBurst = (cx, cy, count = 76) => {
      const baseColor = palette[Math.floor(Math.random() * palette.length)];
      const secondaryColor = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const isInnerRing = i % 3 === 0;
        const speed = isInnerRing
          ? 3 + Math.random() * 5.5
          : 6.5 + Math.random() * 11.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.014,
          size: isInnerRing ? 3.5 + Math.random() * 3 : 2.5 + Math.random() * 3.5,
          color:
            i % 4 === 0
              ? "#FAFAFA"
              : i % 2 === 0
                ? baseColor
                : secondaryColor,
        });
      }
    };

    // Rapid opening salvo
    spawnBurst(width * 0.5, height * 0.45, 100);
    spawnBurst(width * 0.18, height * 0.25, 68);
    spawnBurst(width * 0.82, height * 0.25, 68);
    spawnBurst(width * 0.22, height * 0.75, 60);
    spawnBurst(width * 0.78, height * 0.75, 60);

    const burstInterval = setInterval(() => {
      const rx = width * (0.08 + Math.random() * 0.84);
      const ry = height * (0.1 + Math.random() * 0.75);
      spawnBurst(rx, ry, 72);
    }, 170);

    const render = () => {
      ctx.fillStyle = "rgba(6, 9, 8, 0.22)";
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDist = Math.hypot(cx, cy);

      // Warp-speed radial particle streaks
      for (let i = 0; i < warpStars.length; i += 1) {
        const s = warpStars[i];
        const prevDist = s.dist;
        s.dist += s.speed + s.dist * 0.04;
        if (s.dist > maxDist) {
          s.dist = 15 + Math.random() * 80;
          s.angle = Math.random() * Math.PI * 2;
        } else {
          const x1 = cx + Math.cos(s.angle) * prevDist;
          const y1 = cy + Math.sin(s.angle) * prevDist;
          const x2 = cx + Math.cos(s.angle) * s.dist;
          const y2 = cy + Math.sin(s.angle) * s.dist;
          ctx.globalAlpha = Math.min(1, s.dist / 220);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.width;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      // Firework particles & trails
      ctx.lineWidth = 2.2;
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        const prevX = p.x;
        const prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.976;
        p.vy *= 0.976;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(burstInterval);
      window.removeEventListener("resize", resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 h-full w-full"
    />
  );
};

export default FireworksCanvas;
