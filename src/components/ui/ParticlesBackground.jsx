import React, { useEffect, useRef } from "react";

export function ParticlesBackground({ count = 28, speed = 0.5 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // Layar kecil (Android) tidak perlu partikel sebanyak desktop.
    const effectiveCount =
      window.innerWidth < 640 ? Math.min(count, 12) : count;

    // Particle object
    const particles = Array.from({ length: effectiveCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * speed,
      speedY: -Math.random() * speed - 0.2, // gentle upward drift
      opacity: Math.random() * 0.5 + 0.2,
      isHeart: Math.random() > 0.65,
    }));

    const drawHeart = (x, y, size, opacity) => {
      ctx.save();
      ctx.beginPath();
      ctx.translate(x, y);
      ctx.scale(size / 4, size / 4);
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-2, -3, -5, -3, -5, 0);
      ctx.bezierCurveTo(-5, 3, -1, 5, 0, 7);
      ctx.bezierCurveTo(1, 5, 5, 3, 5, 0);
      ctx.bezierCurveTo(5, -3, 2, -3, 0, 0);
      ctx.fillStyle = `rgba(232, 138, 191, ${opacity * 0.7})`;
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around boundaries
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        if (p.isHeart) {
          drawHeart(p.x, p.y, p.size * 2.5, p.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(169, 149, 232, ${p.opacity * 0.55})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#E88ABF";
          ctx.fill();
        }
      });

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}

export default ParticlesBackground;
