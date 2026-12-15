import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ArrowDown, Download, Folder, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
import resumePDF from "@/Shashank__Kumar.pdf";
import { FloatingCube3D, Gyroscope3D, OrbitalAtom3D, ScrollParallax3D } from "./Cosmic3D";

// Deterministic PRNG helper for stable background stars/particles across renders
const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const roles = [
  "Full Stack Developer",
  "AI & Civic Tech Builder",
  "UI/UX & 3D Web Crafter",
  "Problem Solver & QA Engineer",
];

export const HeroSection = () => {
  const { toast } = useToast();

  // Dynamic role typewriter state
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 42 : 75;

    if (!isDeleting && displayedRole === currentRole) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1800);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && displayedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = window.setTimeout(() => {
      const nextLength = displayedRole.length + (isDeleting ? -1 : 1);
      setDisplayedRole(currentRole.slice(0, nextLength));
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Gentle mouse-reactive 3D parallax for hero content
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });
  const contentRotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const contentRotateY = useTransform(smoothX, [0, 1], [-5, 5]);

  const stars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        left: `${seeded(i + 1) * 100}%`,
        top: `${seeded(i + 101) * 100}%`,
        size: 0.7 + seeded(i + 201) * 2.1,
        glow: 2 + seeded(i + 301) * 3,
        alpha: 0.5 + seeded(i + 401) * 0.5,
        duration: 3 + seeded(i + 501) * 4,
        delay: seeded(i + 601) * 2,
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        left: `${seeded(i + 701) * 100}%`,
        top: `${seeded(i + 801) * 100}%`,
        size: 1.5 + seeded(i + 901) * 2.5,
        xDrift: seeded(i + 1001) * 70 - 35,
        duration: 5.5 + seeded(i + 1101) * 3,
        delay: seeded(i + 1201) * 3,
        color:
          i % 3 === 0
            ? "rgba(79, 172, 254, 0.8)"
            : i % 3 === 1
            ? "rgba(34, 211, 238, 0.7)"
            : "rgba(168, 85, 247, 0.65)",
      })),
    []
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = resumePDF;
    link.download = "Shashank_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Resume Downloaded! 📄",
      description: "Your resume has been downloaded successfully.",
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-background via-background/95 to-background"
    >
      {/* 3D Perspective Cyber Horizon Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] overflow-hidden opacity-45"
        style={{
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 88%)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 88%)",
        }}
      >
        <div
          className="w-full h-[200%] bg-cyber-grid"
          style={{
            transform: "perspective(580px) rotateX(68deg) translateY(-12%)",
            transformOrigin: "center bottom",
          }}
        />
      </div>

      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Realistic Moon with 3D orbital gyroscope rings */}
        <motion.div
          className="hidden sm:block absolute top-16 right-8 md:top-20 md:right-20 w-56 h-56 md:w-64 md:h-64"
          animate={{ y: [0, 22, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* 3D Tilted Orbital Rings around the Moon */}
          <div className="absolute -inset-12 md:-inset-14 flex items-center justify-center">
            <Gyroscope3D
              size={340}
              className="w-full h-full"
              ringColorA="border-cosmic-cyan/35"
              ringColorB="border-primary/35"
              duration={20}
            />
          </div>

          <motion.div
            className="relative w-full h-full rounded-full overflow-hidden"
            style={{
              background:
                "radial-gradient(circle at 35% 25%, rgba(230, 235, 240, 1), rgba(200, 210, 220, 0.95) 15%, rgba(150, 160, 170, 0.8) 35%, rgba(100, 110, 120, 0.6) 60%, rgba(80, 85, 95, 0.4) 85%, transparent 100%)",
              boxShadow:
                "inset -30px -30px 60px rgba(0, 10, 30, 0.6), inset 20px 20px 40px rgba(255, 255, 255, 0.2), 0 0 80px rgba(79, 172, 254, 0.4)",
            }}
            animate={{ rotate: [0, 3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Large impact craters with depth */}
            <div
              className="absolute rounded-full"
              style={{
                top: "20%",
                left: "20%",
                width: "60px",
                height: "60px",
                background:
                  "radial-gradient(circle at 40% 40%, rgba(140, 150, 165, 0.5), rgba(80, 90, 110, 0.8) 40%, rgba(40, 50, 80, 0.9) 100%)",
                boxShadow:
                  "inset -8px -8px 16px rgba(0, 0, 0, 0.7), inset 4px 4px 8px rgba(255, 255, 255, 0.1)",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                top: "55%",
                left: "45%",
                width: "45px",
                height: "45px",
                background:
                  "radial-gradient(circle at 35% 35%, rgba(150, 160, 175, 0.4), rgba(85, 95, 115, 0.7) 40%, rgba(45, 55, 85, 0.9) 100%)",
                boxShadow:
                  "inset -6px -6px 12px rgba(0, 0, 0, 0.6), inset 3px 3px 6px rgba(255, 255, 255, 0.1)",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                top: "35%",
                left: "65%",
                width: "35px",
                height: "35px",
                background:
                  "radial-gradient(circle at 38% 38%, rgba(160, 170, 185, 0.45), rgba(90, 100, 125, 0.75) 50%, rgba(50, 60, 90, 0.85) 100%)",
                boxShadow:
                  "inset -5px -5px 10px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.08)",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                top: "70%",
                left: "25%",
                width: "30px",
                height: "30px",
                background:
                  "radial-gradient(circle at 40% 40%, rgba(155, 165, 180, 0.4), rgba(85, 95, 120, 0.7) 50%, rgba(50, 60, 85, 0.8) 100%)",
                boxShadow:
                  "inset -4px -4px 8px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.08)",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                top: "45%",
                left: "70%",
                width: "25px",
                height: "25px",
                background:
                  "radial-gradient(circle at 35% 35%, rgba(165, 175, 190, 0.4), rgba(95, 105, 130, 0.65) 50%, rgba(55, 65, 95, 0.75) 100%)",
                boxShadow:
                  "inset -3px -3px 6px rgba(0, 0, 0, 0.4), inset 1px 1px 3px rgba(255, 255, 255, 0.06)",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Moon glow aura */}
        <motion.div
          className="hidden sm:block absolute top-16 right-8 md:top-20 md:right-20 w-80 h-80 md:w-96 md:h-96 rounded-full will-change-transform transform-gpu"
          style={{
            background:
              "radial-gradient(circle, rgba(79, 172, 254, 0.18) 0%, rgba(34, 211, 238, 0.08) 38%, transparent 72%)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.88, 0.6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating 3D Geometric Cubes & Atomic Core with scroll parallax */}
        <ScrollParallax3D offset={35} className="hidden md:block absolute top-28 left-12 lg:left-24">
          <FloatingCube3D size={72} duration={20} color="cyan" className="opacity-85" />
        </ScrollParallax3D>
        <ScrollParallax3D offset={-25} className="hidden md:block absolute bottom-28 left-16 lg:left-28">
          <OrbitalAtom3D size={96} duration={14} className="opacity-75" />
        </ScrollParallax3D>
        <ScrollParallax3D offset={30} className="hidden lg:block absolute bottom-24 right-24">
          <FloatingCube3D size={60} duration={22} color="mixed" className="opacity-80" />
        </ScrollParallax3D>

        {/* Deterministic twinkling stars */}
        {stars.map((star, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: `0 0 ${star.glow}px rgba(255, 255, 255, ${star.alpha})`,
            }}
            animate={{
              opacity: [0.15, 0.9, 0.15],
              scale: [0.6, 1.3, 0.6],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Shooting stars effect */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`shooting-star-${i}`}
            className="absolute"
            style={{
              left: "90%",
              top: `${20 + i * 25}%`,
              width: "150px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.8), rgba(34, 211, 238, 0.4), transparent)",
            }}
            animate={{
              x: [-200, -1500],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.5 + i * 0.5,
              repeat: Infinity,
              delay: i * 3,
              ease: "easeIn",
            }}
          />
        ))}

        {/* GPU-composited nebula radial glows */}
        <motion.div
          className="absolute -top-12 -left-12 w-[480px] h-[480px] rounded-full will-change-transform transform-gpu"
          style={{
            background:
              "radial-gradient(circle, rgba(79, 172, 254, 0.16) 0%, rgba(34, 211, 238, 0.06) 45%, transparent 72%)",
          }}
          animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute -bottom-12 -right-12 w-[500px] h-[500px] rounded-full will-change-transform transform-gpu"
          style={{
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(168, 85, 247, 0.06) 45%, transparent 72%)",
          }}
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Central radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cosmic-radial opacity-40" />

        {/* Orbital rings with 3D perspective */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ perspective: 1200 }}
        >
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border border-primary/15"
              style={{
                width: `${320 + ring * 150}px`,
                height: `${320 + ring * 150}px`,
                left: `${-(160 + ring * 75)}px`,
                top: `${-(160 + ring * 75)}px`,
                transformStyle: "preserve-3d",
              }}
              animate={{
                rotateZ: ring % 2 === 0 ? 360 : -360,
                rotateX: ring === 2 ? 64 : ring === 3 ? -52 : 0,
              }}
              transition={{
                rotateZ: {
                  duration: 32 + ring * 10,
                  repeat: Infinity,
                  ease: "linear",
                },
                rotateX: { duration: 0.1 },
              }}
            />
          ))}
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          {particles.map((p, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: p.color,
              }}
              animate={{
                y: [0, -130, 0],
                x: [0, p.xDrift, 0],
                opacity: [0, 0.85, 0],
                scale: [0.5, 1.1, 0.5],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Content with interactive 3D parallax tilt */}
      <div className="relative z-10 container mx-auto px-6 text-center" style={{ perspective: 1200 }}>
        <motion.div
          style={{
            rotateX: contentRotateX,
            rotateY: contentRotateY,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass border border-cosmic-cyan/30 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-xs uppercase tracking-[0.22em] text-white/85 font-medium">
              Welcome to my universe
            </span>
            <Sparkles className="w-3.5 h-3.5 text-cosmic-cyan" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, rotateX: 18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transform: "translateZ(34px)" }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-5 tracking-tight"
          >
            Hi, I'm{" "}
            <span className="text-gradient-cosmic animate-gradient inline-block">
              Shashank Kumar
            </span>
          </motion.h1>

          {/* Dynamic Typewriter Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-2xl text-primary font-medium mb-6 min-h-[2rem] flex items-center justify-center gap-1"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cosmic-cyan via-primary to-cosmic-magenta font-semibold">
              {displayedRole}
            </span>
            <span className="inline-block w-[2px] h-6 bg-cosmic-cyan animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-muted-foreground max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed"
          >
            Building modern, scalable, and impactful digital products that push
            boundaries and create meaningful experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transform: "translateZ(24px)" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Button
                variant="cosmic"
                size="lg"
                onClick={scrollToProjects}
                className="font-semibold shadow-lg shadow-primary/50"
              >
                <Folder className="mr-2 h-5 w-5" />
                View Projects
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }}>
              <Button
                variant="glass"
                size="lg"
                onClick={handleResumeClick}
                className="font-semibold border-primary/30 hover:border-primary/60"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
