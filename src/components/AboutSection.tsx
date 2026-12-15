import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { Code2, Cpu, Sparkles, Terminal } from "lucide-react";
import { FloatingCube3D, Gyroscope3D, OrbitalAtom3D, ScrollParallax3D } from "./Cosmic3D";

const traits = [
  "Problem Solver",
  "Team Player",
  "Quick Learner",
  "Detail Oriented",
];

const quickHighlights = [
  { icon: Code2, value: "16+", label: "Built Projects" },
  { icon: Cpu, value: "200+", label: "DSA Solved" },
  { icon: Sparkles, value: "4+", label: "Hackathons" },
];

const coreModes = [
  { label: "UNIVERSE CORE", sub: "FULL-STACK & AI", accent: "from-cosmic-cyan to-primary" },
  { label: "SYSTEM ARCH", sub: "MERN // SCALABLE", accent: "from-primary to-cosmic-magenta" },
  { label: "3D ENGINE", sub: "INTERACTIVE UI", accent: "from-emerald-400 to-cosmic-cyan" },
];

/**
 * Renders a dual nested CSS 3D tesseract (cube-within-a-cube) for the Universe Core centerpiece.
 */
const TesseractCore3D = () => {
  const outerSize = 112;
  const innerSize = 60;
  const outerHalf = outerSize / 2;
  const innerHalf = innerSize / 2;

  const outerFaces = [
    `rotateY(0deg) translateZ(${outerHalf}px)`,
    `rotateY(180deg) translateZ(${outerHalf}px)`,
    `rotateY(90deg) translateZ(${outerHalf}px)`,
    `rotateY(-90deg) translateZ(${outerHalf}px)`,
    `rotateX(90deg) translateZ(${outerHalf}px)`,
    `rotateX(-90deg) translateZ(${outerHalf}px)`,
  ];

  const innerFaces = [
    `rotateY(0deg) translateZ(${innerHalf}px)`,
    `rotateY(180deg) translateZ(${innerHalf}px)`,
    `rotateY(90deg) translateZ(${innerHalf}px)`,
    `rotateY(-90deg) translateZ(${innerHalf}px)`,
    `rotateX(90deg) translateZ(${innerHalf}px)`,
    `rotateX(-90deg) translateZ(${innerHalf}px)`,
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center pointer-events-none"
      style={{ width: outerSize, height: outerSize, perspective: 900 }}
    >
      {/* Outer wireframe 3D cube */}
      <motion.div
        className="relative will-change-transform"
        style={{ width: outerSize, height: outerSize, transformStyle: "preserve-3d" }}
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{
          rotateX: { duration: 22, repeat: Infinity, ease: "linear" },
          rotateY: { duration: 28, repeat: Infinity, ease: "linear" },
        }}
      >
        {outerFaces.map((transform, i) => (
          <div
            key={`outer-${i}`}
            className="absolute inset-0 rounded-xl border border-cosmic-cyan/50 bg-cosmic-cyan/[0.04] shadow-[inset_0_0_20px_rgba(34,211,238,0.16)]"
            style={{ transform }}
          />
        ))}
      </motion.div>

      {/* Inner counter-rotating 3D energy cube */}
      <motion.div
        className="absolute will-change-transform"
        style={{ width: innerSize, height: innerSize, transformStyle: "preserve-3d" }}
        animate={{ rotateX: [360, 0], rotateY: [360, 0], rotateZ: [0, 180] }}
        transition={{
          rotateX: { duration: 14, repeat: Infinity, ease: "linear" },
          rotateY: { duration: 18, repeat: Infinity, ease: "linear" },
          rotateZ: { duration: 20, repeat: Infinity, ease: "linear" },
        }}
      >
        {innerFaces.map((transform, i) => (
          <div
            key={`inner-${i}`}
            className="absolute inset-0 rounded-lg border border-primary/70 bg-primary/15 shadow-[inset_0_0_16px_rgba(168,85,247,0.35),0_0_14px_rgba(168,85,247,0.22)]"
            style={{ transform }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [modeIndex, setModeIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  // Interactive 3D tilt for the Universe Core portal
  const showcaseRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 170, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 170, damping: 22 });
  const rotateX = useTransform(smoothY, [0, 1], [12, -12]);
  const rotateY = useTransform(smoothX, [0, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = showcaseRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleCoreClick = () => {
    setModeIndex((prev) => (prev + 1) % coreModes.length);
    setPulseCount((prev) => prev + 1);
  };

  const currentMode = coreModes[modeIndex];

  return (
    <section id="about" className="relative py-28 md:py-36 overflow-hidden" ref={ref}>
      {/* Smooth GPU-composited radial glow */}
      <motion.div
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[620px] h-[620px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(270 91% 65% / 0.14) 0%, transparent 68%)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.55, 0.8, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute bottom-0 right-0 w-[540px] h-[540px] rounded-full will-change-transform transform-gpu"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.16), rgba(34, 211, 238, 0.05) 45%, transparent 70%)",
        }}
        animate={{
          x: [0, 25, 0],
          y: [0, -25, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scroll-parallax 3D floating accents */}
      <ScrollParallax3D offset={36} className="hidden lg:block absolute top-14 right-14">
        <FloatingCube3D size={56} duration={20} color="mixed" className="opacity-85" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-28} className="hidden lg:block absolute bottom-16 left-10">
        <OrbitalAtom3D size={86} duration={14} className="opacity-70" />
      </ScrollParallax3D>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Unique Interactive 3D Universe Core Portal */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
            style={{ perspective: 1150 }}
          >
            <motion.div
              ref={showcaseRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onClick={handleCoreClick}
              role="button"
              tabIndex={0}
              aria-label="Interactive 3D Universe Core — click to cycle core mode"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCoreClick();
                }
              }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative w-[340px] h-[340px] md:w-[440px] md:h-[440px] cursor-pointer group focus:outline-none"
            >
              {/* Click pulse shockwave */}
              <AnimatePresence>
                {pulseCount > 0 && (
                  <motion.span
                    key={pulseCount}
                    aria-hidden="true"
                    initial={{ scale: 0.55, opacity: 0.85 }}
                    animate={{ scale: 1.25, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-12 rounded-full border-2 border-cosmic-cyan/70"
                  />
                )}
              </AnimatePresence>

              {/* Outer segmented HUD ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-dashed border-cosmic-cyan/30"
                style={{ transform: "translateZ(6px)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cosmic-cyan glow-cyan" />
              </motion.div>

              {/* Middle cosmic ring */}
              <motion.div
                className="absolute inset-6 rounded-full border border-primary/30"
                style={{ transform: "translateZ(12px)" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              >
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-primary glow-purple" />
              </motion.div>

              {/* 3D Tilted Gyroscope Rings */}
              <div
                className="absolute inset-2 flex items-center justify-center"
                style={{ transform: "translateZ(18px)" }}
              >
                <Gyroscope3D
                  size={400}
                  className="w-full h-full"
                  ringColorA="border-cosmic-cyan/40"
                  ringColorB="border-primary/40"
                  duration={18}
                />
              </div>

              {/* Ambient glow behind core */}
              <div
                aria-hidden="true"
                className="absolute inset-16 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(168, 85, 247, 0.32) 0%, rgba(34, 211, 238, 0.2) 48%, transparent 74%)",
                  transform: "translateZ(26px)",
                }}
              />

              {/* Center Dark Obsidian Sphere with 3D Tesseract & Holographic Monogram */}
              <motion.div
                className="absolute inset-16 md:inset-[4.5rem] rounded-full p-[2px] bg-gradient-to-br from-cosmic-cyan via-primary to-cosmic-magenta shadow-[0_0_55px_rgba(168,85,247,0.45),0_0_85px_rgba(34,211,238,0.2)]"
                style={{ transform: "translateZ(46px)", transformStyle: "preserve-3d" }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div
                  className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, #130b2d 0%, #070414 62%, #030109 100%)",
                  }}
                >
                  {/* Subtle internal cyber grid */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cyber-grid opacity-45"
                    style={{
                      WebkitMaskImage:
                        "radial-gradient(circle, rgba(0,0,0,1) 35%, transparent 82%)",
                      maskImage:
                        "radial-gradient(circle, rgba(0,0,0,1) 35%, transparent 82%)",
                    }}
                  />

                  {/* Dual Nested 3D Rotating Tesseract */}
                  <div className="relative z-10 flex items-center justify-center">
                    <TesseractCore3D />
                  </div>

                  {/* Floating Holographic Monogram & Live Telemetry */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
                    style={{ transform: "translateZ(30px)" }}
                  >
                    <motion.div
                      key={currentMode.label}
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="text-center px-3 py-2 rounded-2xl bg-[#05020e]/65 backdrop-blur-sm border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.75)]"
                    >
                      <div className="flex items-center justify-center gap-1.5 text-2xl md:text-3xl font-display font-black tracking-tight text-white">
                        <span className="text-cosmic-cyan">&lt;</span>
                        <span className={`bg-gradient-to-r ${currentMode.accent} bg-clip-text text-transparent`}>
                          SK
                        </span>
                        <span className="text-primary">/&gt;</span>
                      </div>
                      <div className="text-[9px] md:text-[10px] font-mono tracking-[0.22em] text-cosmic-cyan/90 mt-0.5">
                        {currentMode.sub}
                      </div>
                    </motion.div>
                  </div>

                  {/* Subtle holographic scan sweep */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cosmic-cyan/55 to-transparent z-30"
                    animate={{ top: ["-5%", "105%"], opacity: [0, 0.75, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      repeatDelay: 1.4,
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating 3D HUD Badges around the Universe Core */}
              <motion.div
                style={{ transform: "translateZ(72px)" }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2 absolute top-6 -left-2 glass-strong px-3.5 py-1.5 rounded-full border border-cosmic-cyan/35 shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-white/90">Full-Stack & AI</span>
              </motion.div>

              <motion.div
                style={{ transform: "translateZ(68px)" }}
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="hidden sm:flex items-center gap-2 absolute bottom-8 -right-2 glass-strong px-3.5 py-1.5 rounded-full border border-primary/40 shadow-[0_8px_24px_rgba(0,0,0,0.65)]"
              >
                <Terminal className="w-3.5 h-3.5 text-cosmic-cyan" />
                <span className="text-xs font-semibold text-white/90">Click Core to Switch</span>
              </motion.div>

              {/* Orbiting 3D planet sphere */}
              <motion.div
                className="absolute right-2 top-1/4 w-10 h-10 rounded-full pointer-events-none"
                style={{
                  transform: "translateZ(64px)",
                  background:
                    "radial-gradient(circle at 35% 30%, rgba(103, 232, 249, 0.9), rgba(168, 85, 247, 0.55) 55%, rgba(10, 6, 26, 0.92) 100%)",
                  boxShadow: "0 0 24px rgba(34, 211, 238, 0.5)",
                }}
                animate={{ y: [0, 10, 0], scale: [1, 1.08, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.h2
              className="text-sm uppercase tracking-[0.2em] text-primary mb-4"
              animate={isInView ? { opacity: [0, 1] } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Universe Core
            </motion.h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-6">
              About <span className="text-gradient-cosmic">Me</span>
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              {[
                "I'm a passionate Computer Science Engineer from Chandigarh University, driven by the art of creating digital experiences that matter.",
                "My journey revolves around crafting clean, intuitive UIs and building scalable systems that solve real-world problems.",
                "I'm deeply fascinated by open-source development, AI-powered platforms, and the ever-evolving landscape of modern web technologies.",
              ].map((text, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Interactive Dark-Glass Highlight Metrics */}
            <div className="grid grid-cols-3 gap-3 mb-7">
              {quickHighlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="glass rounded-2xl p-3.5 text-center border border-white/10 hover:border-cosmic-cyan/40 transition-smooth"
                >
                  <item.icon className="w-4 h-4 text-cosmic-cyan mx-auto mb-1.5" />
                  <div className="text-xl font-display font-bold text-white">{item.value}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trait tags */}
            <div className="flex flex-wrap gap-3">
              {traits.map((trait, index) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, scale: 0.85, y: 10 }}
                  animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                  whileHover={{ scale: 1.07, y: -2 }}
                  transition={{ delay: 0.45 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass px-4 py-2 rounded-full text-sm text-primary border border-primary/20 hover:glow-purple hover:border-primary/50 transition-smooth cursor-default"
                >
                  {trait}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
