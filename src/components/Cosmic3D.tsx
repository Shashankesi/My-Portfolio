import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import React, { useEffect, useRef } from "react";

interface FloatingCube3DProps {
  size?: number;
  className?: string;
  duration?: number;
  color?: "cyan" | "purple" | "mixed";
}

/**
 * Renders a crisp CSS 3D rotating cube with neon cosmic edges and a glowing inner core.
 */
export const FloatingCube3D = ({
  size = 64,
  className = "",
  duration = 18,
  color = "mixed",
}: FloatingCube3DProps) => {
  const half = size / 2;

  const faceColors =
    color === "cyan"
      ? "border-cosmic-cyan/60 bg-cosmic-cyan/[0.06] shadow-[inset_0_0_18px_rgba(34,211,238,0.22),0_0_14px_rgba(34,211,238,0.12)]"
      : color === "purple"
      ? "border-primary/60 bg-primary/[0.07] shadow-[inset_0_0_18px_rgba(168,85,247,0.24),0_0_14px_rgba(168,85,247,0.12)]"
      : "border-cosmic-cyan/55 bg-gradient-to-br from-primary/[0.08] to-cosmic-cyan/[0.06] shadow-[inset_0_0_18px_rgba(168,85,247,0.2),0_0_14px_rgba(34,211,238,0.12)]";

  const coreColor =
    color === "cyan"
      ? "bg-cosmic-cyan/80 shadow-[0_0_24px_rgba(34,211,238,0.9)]"
      : color === "purple"
      ? "bg-primary/80 shadow-[0_0_24px_rgba(168,85,247,0.9)]"
      : "bg-gradient-to-tr from-primary to-cosmic-cyan shadow-[0_0_24px_rgba(56,189,248,0.85)]";

  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 900,
      }}
    >
      <motion.div
        className="relative w-full h-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
          y: [0, -14, 0],
        }}
        transition={{
          rotateX: { duration, repeat: Infinity, ease: "linear" },
          rotateY: { duration: duration * 1.35, repeat: Infinity, ease: "linear" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* Glowing inner energy core */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${coreColor}`}
          style={{
            width: Math.max(8, size * 0.2),
            height: Math.max(8, size * 0.2),
          }}
        />
        {faces.map((transform, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 rounded-lg border ${faceColors}`}
            style={{
              transform,
              backfaceVisibility: "visible",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

interface Gyroscope3DProps {
  className?: string;
  size?: number;
  ringColorA?: string;
  ringColorB?: string;
  duration?: number;
}

/**
 * Renders multi-axis 3D tilted orbital gyroscope rings with orbiting nodes.
 */
export const Gyroscope3D = ({
  className = "",
  size = 240,
  ringColorA = "border-cosmic-cyan/40",
  ringColorB = "border-primary/40",
  duration = 16,
}: Gyroscope3DProps) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 1000,
      }}
    >
      <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          className={`absolute inset-0 rounded-full border ${ringColorA} will-change-transform`}
          style={{
            transformStyle: "preserve-3d",
            boxShadow: "0 0 24px rgba(34, 211, 238, 0.14)",
          }}
          animate={{
            rotateX: [68, 68],
            rotateY: [-18, 18, -18],
            rotateZ: [0, 360],
          }}
          transition={{
            rotateY: { duration: duration * 0.7, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration, repeat: Infinity, ease: "linear" },
          }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cosmic-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
        </motion.div>

        <motion.div
          className={`absolute inset-4 rounded-full border ${ringColorB} will-change-transform`}
          style={{
            transformStyle: "preserve-3d",
            boxShadow: "0 0 24px rgba(168, 85, 247, 0.14)",
          }}
          animate={{
            rotateX: [-64, -64],
            rotateY: [22, -22, 22],
            rotateZ: [360, 0],
          }}
          transition={{
            rotateY: { duration: duration * 0.85, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: duration * 1.25, repeat: Infinity, ease: "linear" },
          }}
        >
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(168,85,247,0.9)]" />
        </motion.div>
      </div>
    </div>
  );
};

interface OrbitalAtom3DProps {
  className?: string;
  size?: number;
  duration?: number;
}

/**
 * Renders a 3-plane 3D atomic/cybernetic gyroscope with a glowing central core.
 */
export const OrbitalAtom3D = ({
  className = "",
  size = 110,
  duration = 12,
}: OrbitalAtom3DProps) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ width: size, height: size, perspective: 900 }}
    >
      <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
        {/* Central core */}
        <motion.div
          className="w-4 h-4 rounded-full bg-gradient-to-br from-cosmic-cyan to-primary shadow-[0_0_24px_rgba(34,211,238,0.9)]"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {[0, 60, -60].map((tilt, i) => (
          <motion.div
            key={tilt}
            className={`absolute inset-1 rounded-full border ${
              i === 0
                ? "border-cosmic-cyan/50"
                : i === 1
                ? "border-primary/50"
                : "border-blue-400/45"
            }`}
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateY(${tilt}deg) rotateX(68deg)`,
            }}
            animate={{ rotateZ: i % 2 === 0 ? [0, 360] : [360, 0] }}
            transition={{ duration: duration + i * 3, repeat: Infinity, ease: "linear" }}
          >
            <span
              className={`absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                i === 0 ? "bg-cosmic-cyan" : "bg-primary"
              } shadow-[0_0_10px_currentColor]`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

interface ScrollParallax3DProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Wraps background 3D elements with subtle scroll-linked vertical parallax.
 */
export const ScrollParallax3D = ({
  children,
  offset = 50,
  className = "",
}: ScrollParallax3DProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const smoothY = useSpring(y, { stiffness: 120, damping: 24 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: smoothY }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Global cursor-tracking ambient dark-theme spotlight across the viewport.
 */
export const CosmicCursorGlow = () => {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  const background = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(139, 92, 246, 0.08), rgba(34, 211, 238, 0.04) 40%, transparent 72%)`;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] hidden md:block"
      style={{ background }}
    />
  );
};

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * Interactive 3D perspective card with spring-smoothed tilt and cursor-tracking specular sheen.
 */
export const Tilt3DCard = ({
  children,
  className = "",
  maxTilt = 8,
  glareOpacity = 0.14,
}: Tilt3DCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, ${glareOpacity}), rgba(34, 211, 238, 0.07) 35%, transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ z: 12 }}
        transition={{ duration: 0.25 }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {/* Dynamic 3D specular highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
          style={{ background: glareBackground }}
        />
      </motion.div>
    </div>
  );
};
