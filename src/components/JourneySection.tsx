import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";
import {
  GraduationCap,
  School,
  Code,
  Rocket,
  Briefcase,
  ChevronDown,
  Sparkles,
  Layers,
  Clock,
  Cpu,
  FolderGit2,
  Quote,
  Compass,
} from "lucide-react";
import {
  FloatingCube3D,
  OrbitalAtom3D,
  ScrollParallax3D,
  Tilt3DCard,
} from "./Cosmic3D";

interface JourneyItem {
  step: string;
  shortLabel: string;
  icon: React.ElementType;
  period: string;
  title: string;
  institution: string;
  highlights: string[];
  tags: string[];
  quote: string;
  accentGradient: string;
  badgeText: string;
}

const journeyItems: JourneyItem[] = [
  {
    step: "01",
    shortLabel: "Foundation",
    icon: School,
    period: "Secondary Education (10th)",
    title: "Foundation Phase",
    institution: "The Mahabodhi Tree, Matihani – Bodh Gaya",
    highlights: [
      "Built strong fundamentals in mathematics and logical thinking",
      "Developed discipline, consistency, and curiosity",
      "First exposure to computers and structured problem-solving",
    ],
    tags: ["Mathematics", "Logical Thinking", "Curiosity"],
    quote: "This phase laid the foundation of my mindset and learning discipline.",
    accentGradient: "from-violet-500 to-purple-500",
    badgeText: "text-violet-300",
  },
  {
    step: "02",
    shortLabel: "Exploration",
    icon: School,
    period: "Higher Secondary (12th)",
    title: "Exploration Phase",
    institution: "B. L. Indo Anglian Public School, Aurangabad, Bihar",
    highlights: [
      "Chose a Computer Science–oriented path",
      "Learned basic programming concepts and core fundamentals",
      "Started understanding how software solves real-world problems",
    ],
    tags: ["Computer Science", "Programming Basics", "Problem Solving"],
    quote: "This is where my interest in technology turned into a clear direction.",
    accentGradient: "from-blue-500 to-cosmic-cyan",
    badgeText: "text-sky-300",
  },
  {
    step: "03",
    shortLabel: "B.E. CSE",
    icon: GraduationCap,
    period: "B.E. Computer Science (2023 – 2027)",
    title: "Growth & Creation Phase",
    institution: "Chandigarh University",
    highlights: [
      "Studying core Computer Science subjects",
      "Building real-world projects alongside academics",
      "Exploring Full Stack MERN, UI/UX, and AI-powered apps",
      "Focused on clean code and scalable systems",
    ],
    tags: ["MERN Stack", "DSA", "UI/UX", "AI Apps"],
    quote: "I don't just learn concepts — I apply them by building.",
    accentGradient: "from-cosmic-cyan to-emerald-400",
    badgeText: "text-cosmic-cyan",
  },
  {
    step: "04",
    shortLabel: "Builder",
    icon: Code,
    period: "Present",
    title: "Builder Mindset",
    institution: "Active Development",
    highlights: [
      "Developing full-stack applications with real deployments",
      "Integrating AI features into web platforms",
      "Improving performance, scalability, and design quality",
      "Learning continuously through hands-on projects",
    ],
    tags: ["Production Apps", "AI Integration", "Performance", "3D Web"],
    quote: "Every project is a step toward mastery.",
    accentGradient: "from-primary to-fuchsia-500",
    badgeText: "text-purple-300",
  },
  {
    step: "05",
    shortLabel: "Impact",
    icon: Rocket,
    period: "Future Vision",
    title: "Impact Phase",
    institution: "The Journey Continues",
    highlights: [
      "Become a highly skilled software engineer",
      "Build scalable, intelligent platforms that help people",
      "Work deeply with AI + system design",
      "Contribute to open-source and impactful digital products",
    ],
    tags: ["System Design", "Scalable AI", "Open Source"],
    quote: "My goal is not just to write code, but to create solutions that matter.",
    accentGradient: "from-cosmic-cyan to-primary",
    badgeText: "text-cosmic-cyan",
  },
];

const journeyStats = [
  { icon: Layers, label: "Learning Phases", value: "5+" },
  { icon: Clock, label: "Years Active", value: "10+" },
  { icon: Cpu, label: "Skills Acquired", value: "20+" },
  { icon: FolderGit2, label: "Projects Built", value: "30+" },
];

export const JourneySection = () => {
  const ref = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [expandedIndices, setExpandedIndices] = useState<number[]>([2]);
  const [activePhase, setActivePhase] = useState<number>(2);

  // Scroll-driven laser progress along the vertical timeline spine
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const allExpanded = expandedIndices.length === journeyItems.length;

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIndices([]);
    } else {
      setExpandedIndices(journeyItems.map((_, idx) => idx));
    }
  };

  const jumpToPhase = (index: number) => {
    setActivePhase(index);
    if (!expandedIndices.includes(index)) {
      setExpandedIndices((prev) => [...prev, index]);
    }
    itemRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section id="journey" className="relative py-28 md:py-36 overflow-hidden" ref={ref}>
      {/* Smooth GPU-composited radial glow orbs */}
      <motion.div
        className="pointer-events-none absolute top-1/4 left-0 w-[560px] h-[560px] rounded-full will-change-transform transform-gpu"
        style={{
          background:
            "radial-gradient(circle, hsl(190 95% 50% / 0.14) 0%, hsl(270 91% 65% / 0.07) 45%, transparent 70%)",
        }}
        animate={{ y: [0, 45, 0], x: [0, -25, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-1/4 right-0 w-[560px] h-[560px] rounded-full will-change-transform transform-gpu"
        style={{
          background:
            "radial-gradient(circle, hsl(270 91% 60% / 0.15) 0%, hsl(190 95% 50% / 0.07) 45%, transparent 70%)",
        }}
        animate={{ y: [0, -45, 0], x: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />

      {/* Scroll-parallax 3D objects */}
      <ScrollParallax3D offset={40} className="hidden lg:block absolute top-28 right-14">
        <FloatingCube3D size={56} duration={21} color="cyan" className="opacity-75" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-35} className="hidden lg:block absolute bottom-32 left-12">
        <OrbitalAtom3D size={92} duration={15} className="opacity-75" />
      </ScrollParallax3D>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cosmic-cyan/35 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-cosmic-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-cosmic-cyan to-primary bg-clip-text text-transparent">
              Growth Timeline
            </span>
          </motion.div>

          <h2 className="text-sm uppercase tracking-[0.22em] text-primary mb-4 flex items-center justify-center gap-2">
            <Compass className="w-4 h-4 text-cosmic-cyan" />
            From Roots to Real-World Building
          </h2>
          <h3 className="text-5xl md:text-6xl font-display font-black mb-5 tracking-tight">
            My{" "}
            <span className="text-gradient-cosmic animate-gradient">
              Journey
            </span>
          </h3>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            An interactive roadmap through education, engineering fundamentals, and building scalable real-world products.
          </p>
        </motion.div>

        {/* Interactive Phase Navigator & Expand/Collapse Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16 flex flex-col sm:flex-row items-center justify-between gap-4 glass-strong rounded-2xl p-3 border border-white/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {journeyItems.map((item, idx) => {
              const isActive = activePhase === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => jumpToPhase(idx)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-300 flex items-center gap-1.5 ${
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-white hover:bg-white/5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="journeyPhasePill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cosmic-cyan/80 to-primary/80 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                    />
                  )}
                  <span className="relative z-10 opacity-75 font-mono">{item.step}</span>
                  <span className="relative z-10">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold glass border border-cosmic-cyan/30 text-cosmic-cyan hover:bg-cosmic-cyan/10 transition-smooth whitespace-nowrap"
          >
            {allExpanded ? "Collapse Insights" : "Expand All Insights"}
          </button>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto" ref={timelineRef}>
          {/* Static dim track spine */}
          <div
            aria-hidden="true"
            className="absolute left-7 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 rounded-full"
          />

          {/* Scroll-driven glowing energy spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute left-7 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-cosmic-cyan via-primary to-cosmic-magenta shadow-[0_0_16px_rgba(34,211,238,0.65)]"
          />

          <div className="space-y-12 md:space-y-16">
            {journeyItems.map((item, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedIndices.includes(index);
              const isActive = activePhase === index;

              return (
                <motion.div
                  key={item.title}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  initial={{ opacity: 0, y: 36 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onViewportEnter={() => setActivePhase(index)}
                  className={`relative flex items-start ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-row`}
                >
                  {/* Card column */}
                  <div
                    className={`w-full md:w-[calc(50%-2.75rem)] pl-16 md:pl-0 ${
                      isEven ? "md:pr-4" : "md:pl-4"
                    }`}
                  >
                    <Tilt3DCard maxTilt={5} glareOpacity={0.12} className="rounded-3xl group">
                      <div
                        onClick={() => {
                          setActivePhase(index);
                          toggleExpand(index);
                        }}
                        className={`relative overflow-hidden rounded-3xl bg-[#070512]/90 backdrop-blur-xl border transition-smooth cursor-pointer ${
                          isActive
                            ? "border-cosmic-cyan/45 shadow-[0_20px_50px_-15px_rgba(34,211,238,0.22)]"
                            : "border-white/10 hover:border-white/25"
                        }`}
                      >
                        {/* Top gradient accent bar */}
                        <div
                          className={`h-[2px] w-full bg-gradient-to-r ${item.accentGradient} opacity-75`}
                        />

                        {/* Watermark step number */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none select-none absolute top-4 ${
                            isEven ? "right-6 md:left-6 md:right-auto" : "right-6"
                          } text-6xl font-display font-black text-white/[0.035] group-hover:text-cosmic-cyan/[0.08] transition-colors duration-500`}
                        >
                          {item.step}
                        </div>

                        <div
                          className={`relative z-10 p-6 md:p-8 ${
                            isEven ? "md:text-right text-left" : "text-left"
                          }`}
                        >
                          {/* Period Pill & Phase */}
                          <div
                            className={`flex items-center gap-2.5 mb-3 flex-wrap ${
                              isEven ? "md:justify-end justify-start" : "justify-start"
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs font-bold tracking-wide ${item.badgeText}`}
                            >
                              <span className="font-mono opacity-80">{item.step}</span>
                              <span>•</span>
                              <span>{item.period}</span>
                            </span>
                          </div>

                          {/* Title */}
                          <h4 className="text-2xl md:text-[1.65rem] font-display font-bold text-white mb-2 group-hover:text-cosmic-cyan transition-colors duration-300">
                            {item.title}
                          </h4>

                          {/* Institution */}
                          <p
                            className={`text-muted-foreground text-sm mb-5 flex items-center gap-2 ${
                              isEven ? "md:justify-end justify-start" : "justify-start"
                            }`}
                          >
                            <Briefcase className="w-4 h-4 text-cosmic-cyan flex-shrink-0" />
                            <span>{item.institution}</span>
                          </p>

                          {/* Highlights */}
                          <div className="space-y-2.5 mb-5 text-sm text-white/80">
                            {item.highlights.map((highlight, hIndex) => (
                              <div
                                key={hIndex}
                                className={`flex items-start gap-2.5 ${
                                  isEven
                                    ? "md:flex-row-reverse md:text-right flex-row text-left"
                                    : "flex-row text-left"
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${item.accentGradient} mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]`}
                                />
                                <span className="leading-relaxed">{highlight}</span>
                              </div>
                            ))}
                          </div>

                          {/* Focus Tags */}
                          <div
                            className={`flex flex-wrap gap-1.5 mb-4 ${
                              isEven ? "md:justify-end justify-start" : "justify-start"
                            }`}
                          >
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-white/75"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Expandable Quote Section */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div
                                  className={`pt-4 mt-2 border-t border-white/10 flex items-start gap-2.5 ${
                                    isEven
                                      ? "md:flex-row-reverse md:text-right flex-row text-left"
                                      : "flex-row text-left"
                                  }`}
                                >
                                  <Quote className="w-4 h-4 text-cosmic-cyan flex-shrink-0 mt-0.5 opacity-80" />
                                  <p className="text-sm italic text-cosmic-cyan/95 font-medium leading-relaxed">
                                    "{item.quote}"
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Expand button */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActivePhase(index);
                              toggleExpand(index);
                            }}
                            className={`mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cosmic-cyan hover:text-white transition-colors ${
                              isEven ? "md:flex-row-reverse" : ""
                            }`}
                          >
                            <span>{isExpanded ? "Hide Insight" : "Read Insight"}</span>
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.25 }}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </motion.span>
                          </button>
                        </div>
                      </div>
                    </Tilt3DCard>
                  </div>

                  {/* Center 3D Orbital Timeline Node */}
                  <motion.button
                    type="button"
                    aria-label={`Focus ${item.title}`}
                    onClick={() => jumpToPhase(index)}
                    className="absolute left-7 md:left-1/2 -translate-x-1/2 top-6 z-20 focus:outline-none"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.25 + index * 0.1 }}
                  >
                    <div className="relative" style={{ perspective: 600 }}>
                      {/* Rotating outer 3D ring on active node */}
                      {isActive && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute -inset-2 rounded-full border border-cosmic-cyan/60"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                      )}
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.94 }}
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-full glass-strong flex items-center justify-center border-2 transition-smooth ${
                          isActive
                            ? "border-cosmic-cyan shadow-[0_0_28px_rgba(34,211,238,0.55)]"
                            : "border-white/25 hover:border-cosmic-cyan/60"
                        }`}
                      >
                        <item.icon
                          className={`w-5 h-5 md:w-6 md:h-6 ${
                            isActive ? "text-cosmic-cyan" : "text-white/75"
                          }`}
                        />
                      </motion.div>
                    </div>
                  </motion.button>

                  {/* Opposite side spacer */}
                  <div className="hidden md:block md:w-[calc(50%-2.75rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3D Journey Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          {journeyStats.map((stat, idx) => (
            <div key={stat.label} className="group h-full">
              <Tilt3DCard maxTilt={9} glareOpacity={0.14} className="rounded-2xl">
                <div className="relative h-full overflow-hidden rounded-2xl bg-[#070512]/85 border border-white/10 p-6 text-center group-hover:border-cosmic-cyan/45 transition-smooth">
                  <stat.icon className="w-5 h-5 text-cosmic-cyan mx-auto mb-2.5 opacity-85 group-hover:scale-110 transition-transform" />
                  <motion.div
                    className="text-3xl font-display font-black text-gradient-cosmic mb-1.5"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 160,
                      damping: 16,
                      delay: 0.55 + idx * 0.08,
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <p className="text-xs md:text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default JourneySection;
