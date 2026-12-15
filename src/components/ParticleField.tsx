import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  phase: number;
  twinkleSpeed: number;
  speed: number;
}

/**
 * Renders a GPU-friendly twinkling starfield canvas with HiDPI scaling and pre-rendered glow sprite.
 */
export const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Pre-render a reusable soft glow sprite to avoid creating radial gradients every frame
    const glowSprite = document.createElement("canvas");
    glowSprite.width = 32;
    glowSprite.height = 32;
    const glowCtx = glowSprite.getContext("2d");
    if (glowCtx) {
      const grad = glowCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(167, 139, 250, 0.38)");
      grad.addColorStop(0.5, "rgba(56, 189, 248, 0.14)");
      grad.addColorStop(1, "transparent");
      glowCtx.fillStyle = grad;
      glowCtx.fillRect(0, 0, 32, 32);
    }

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const numStars = width < 768 ? 90 : 140;
    const stars: Star[] = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.5,
      baseOpacity: Math.random() * 0.65 + 0.25,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.025 + 0.01,
      speed: Math.random() * 0.45 + 0.1,
    }));

    const drawFrame = (shouldStep: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (shouldStep) {
          star.phase += star.twinkleSpeed;
          star.y += star.speed * 0.12;
          if (star.y > height) {
            star.y = 0;
            star.x = Math.random() * width;
          }
        }

        const opacity = Math.max(
          0.12,
          Math.min(1, star.baseOpacity + Math.sin(star.phase) * 0.22)
        );

        if (star.size > 1.5) {
          const glowSize = star.size * 5;
          ctx.globalAlpha = opacity;
          ctx.drawImage(
            glowSprite,
            star.x - glowSize / 2,
            star.y - glowSize / 2,
            glowSize,
            glowSize
          );
          ctx.globalAlpha = 1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawFrame(false);
      return () => {
        window.removeEventListener("resize", resizeCanvas);
      };
    }

    let animationId = 0;
    const animate = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 transform-gpu"
      style={{ opacity: 0.6 }}
    />
  );
};
