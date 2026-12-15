import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, useMemo } from "react";
import {
  Beaker,
  Send,
  Code,
  Coffee,
  X,
  Search,
  LayoutGrid,
  Orbit,
  Star,
  Sparkles,
} from "lucide-react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiPostman,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiFirebase,
  SiPython,
  SiCplusplus,
  SiGit,
  SiGithub,
  SiDocker,
  SiSelenium,
  SiJunit5,
  SiApachemaven,
} from "react-icons/si";
import {
  FloatingCube3D,
  OrbitalAtom3D,
  ScrollParallax3D,
  Tilt3DCard,
} from "./Cosmic3D";

interface Skill {
  name: string;
  x: number;
  y: number;
  color: string;
  size: number;
  icon: React.ReactNode;
  category: "frontend" | "backend" | "database" | "tools" | "languages" | "testing";
  proficiency?: number; // 1-5
  description: string;
  usedFor: string[];
  experience?: string;
}

const skills: Skill[] = [
  // Frontend
  { name: "HTML", x: 12, y: 12, color: "text-orange-500", size: 1.2, icon: <SiHtml5 />, category: "frontend", proficiency: 5, description: "HyperText Markup Language", usedFor: ["Web Structure", "Semantic HTML", "Accessibility"], experience: "5+ years" },
  { name: "CSS", x: 22, y: 10, color: "text-blue-400", size: 1.15, icon: <SiCss3 />, category: "frontend", proficiency: 5, description: "Cascading Style Sheets", usedFor: ["Styling", "Animations", "Responsive Design"], experience: "5+ years" },
  { name: "JavaScript", x: 32, y: 12, color: "text-yellow-400", size: 1.25, icon: <SiJavascript />, category: "frontend", proficiency: 5, description: "Dynamic Web Scripting", usedFor: ["DOM Manipulation", "Event Handling", "ES6+ Features"], experience: "5+ years" },
  { name: "React", x: 45, y: 14, color: "text-cyan-400", size: 1.35, icon: <SiReact />, category: "frontend", proficiency: 5, description: "Component-Driven UI Library", usedFor: ["Component Development", "State Management", "Hooks"], experience: "4+ years" },
  { name: "TypeScript", x: 35, y: 29, color: "text-blue-500", size: 1.1, icon: <SiTypescript />, category: "frontend", proficiency: 4, description: "Typed JavaScript Superset", usedFor: ["Type Safety", "Better IDE Support", "Large Projects"], experience: "3+ years" },
  { name: "Tailwind", x: 18, y: 38, color: "text-cyan-500", size: 1.05, icon: <SiTailwindcss />, category: "frontend", proficiency: 5, description: "Utility-First CSS Framework", usedFor: ["Rapid Styling", "Responsive Design", "Design Systems"], experience: "3+ years" },
  { name: "Redux", x: 26, y: 24, color: "text-purple-500", size: 1, icon: <SiRedux />, category: "frontend", proficiency: 4, description: "State Management Library", usedFor: ["Global State", "Predictable Updates", "DevTools"], experience: "3+ years" },

  // Backend
  { name: "Node.js", x: 55, y: 16, color: "text-green-500", size: 1.3, icon: <SiNodedotjs />, category: "backend", proficiency: 5, description: "JavaScript Runtime", usedFor: ["Server Development", "APIs", "Real-time Apps"], experience: "4+ years" },
  { name: "Express", x: 55, y: 35, color: "text-gray-300", size: 1.25, icon: <SiExpress />, category: "backend", proficiency: 5, description: "Minimal Web Framework", usedFor: ["REST APIs", "Middleware", "Routing"], experience: "4+ years" },
  { name: "REST API", x: 49, y: 52, color: "text-cosmic-blue", size: 1.1, icon: <Send className="w-full h-full" />, category: "backend", proficiency: 5, description: "Representational State Transfer", usedFor: ["HTTP Methods", "Resource Design", "API Architecture"], experience: "4+ years" },
  { name: "Authentication", x: 69, y: 27, color: "text-cosmic-cyan", size: 1, icon: <SiNodedotjs />, category: "backend", proficiency: 4, description: "User Verification Systems", usedFor: ["JWT", "OAuth", "Sessions"], experience: "3+ years" },
  { name: "Middleware", x: 69, y: 47, color: "text-primary", size: 0.95, icon: <SiExpress />, category: "backend", proficiency: 4, description: "Request/Response Processing", usedFor: ["Logging", "Validation", "Error Handling"], experience: "3+ years" },

  // Database
  { name: "MongoDB", x: 81, y: 16, color: "text-green-500", size: 1.25, icon: <SiMongodb />, category: "database", proficiency: 5, description: "NoSQL Document Database", usedFor: ["Flexible Schema", "Scalability", "Aggregation"], experience: "4+ years" },
  { name: "Mongoose", x: 81, y: 34, color: "text-red-500", size: 1.05, icon: <SiMongoose />, category: "database", proficiency: 4, description: "MongoDB Object Modeler", usedFor: ["Schema Validation", "Middleware", "Population"], experience: "3+ years" },
  { name: "PostgreSQL", x: 81, y: 51, color: "text-blue-400", size: 1, icon: <SiPostgresql />, category: "database", proficiency: 3, description: "Advanced SQL Database", usedFor: ["Complex Queries", "ACID Compliance", "Relationships"], experience: "2+ years" },
  { name: "Firebase", x: 81, y: 66, color: "text-yellow-500", size: 0.95, icon: <SiFirebase />, category: "database", proficiency: 4, description: "Real-Time Cloud Platform", usedFor: ["Real-time Sync", "Authentication", "Hosting"], experience: "2+ years" },

  // Languages
  { name: "Python", x: 92, y: 14, color: "text-blue-400", size: 1.15, icon: <SiPython />, category: "languages", proficiency: 4, description: "Versatile Programming Language", usedFor: ["Scripting", "Automation", "Data Analysis"], experience: "3+ years" },
  { name: "Java", x: 92, y: 33, color: "text-orange-500", size: 1.1, icon: <Coffee className="w-full h-full" />, category: "languages", proficiency: 4, description: "Enterprise Java Programming", usedFor: ["OOP", "JUnit Testing", "Backend"], experience: "2+ years" },
  { name: "C++", x: 92, y: 51, color: "text-blue-500", size: 1, icon: <SiCplusplus />, category: "languages", proficiency: 3, description: "System-Level Programming", usedFor: ["Performance", "Algorithms", "DSA"], experience: "1+ years" },

  // Tools
  { name: "Git", x: 71, y: 78, color: "text-red-500", size: 1.05, icon: <SiGit />, category: "tools", proficiency: 5, description: "Version Control System", usedFor: ["Repository Management", "Branching", "Collaboration"], experience: "4+ years" },
  { name: "GitHub", x: 87, y: 80, color: "text-gray-200", size: 1.05, icon: <SiGithub />, category: "tools", proficiency: 5, description: "Code Hosting Platform", usedFor: ["Source Control", "Collaboration", "CI/CD"], experience: "4+ years" },
  { name: "Docker", x: 60, y: 69, color: "text-blue-400", size: 0.95, icon: <SiDocker />, category: "tools", proficiency: 3, description: "Container Platform", usedFor: ["Containerization", "Deployment", "Environments"], experience: "2+ years" },
  { name: "VS Code", x: 43, y: 72, color: "text-cyan-400", size: 0.9, icon: <Code className="w-full h-full" />, category: "tools", proficiency: 5, description: "Code Editor", usedFor: ["Development", "Extensions", "Debugging"], experience: "4+ years" },

  // Testing
  { name: "Selenium", x: 27, y: 56, color: "text-green-500", size: 1.15, icon: <SiSelenium />, category: "testing", proficiency: 5, description: "Browser Automation Tool", usedFor: ["UI Testing", "Cross-browser", "Automation"], experience: "3+ years" },
  { name: "JUnit", x: 14, y: 65, color: "text-red-500", size: 1, icon: <SiJunit5 />, category: "testing", proficiency: 4, description: "Java Testing Framework", usedFor: ["Unit Testing", "Test Annotations", "Assertions"], experience: "2+ years" },
  { name: "API Testing", x: 52, y: 61, color: "text-orange-500", size: 1.05, icon: <Beaker className="w-full h-full" />, category: "testing", proficiency: 5, description: "REST API Validation", usedFor: ["Endpoint Testing", "Response Validation", "Status Codes"], experience: "3+ years" },
  { name: "Maven", x: 27, y: 77, color: "text-red-600", size: 1, icon: <SiApachemaven />, category: "testing", proficiency: 4, description: "Build Management Tool", usedFor: ["Project Structure", "Dependencies", "Building"], experience: "2+ years" },
  { name: "TestNG", x: 11, y: 79, color: "text-orange-500", size: 0.95, icon: <Beaker className="w-full h-full" />, category: "testing", proficiency: 4, description: "Advanced Testing Framework", usedFor: ["Parallel Testing", "Data-driven", "Reports"], experience: "2+ years" },
  { name: "Postman", x: 70, y: 60, color: "text-orange-400", size: 0.95, icon: <SiPostman />, category: "testing", proficiency: 5, description: "API Development Tool", usedFor: ["API Testing", "Collections", "Documentation"], experience: "3+ years" },
];

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 6], [3, 5],
  [3, 7], [2, 7], [6, 8],
  [7, 8], [8, 9], [9, 10], [8, 11],
  [8, 12], [12, 13], [9, 12], [8, 14], [8, 15],
  [23, 24], [9, 25], [25, 28], [24, 26], [26, 27], [2, 23], [17, 23],
  [16, 17], [17, 18], [16, 7],
  [8, 19], [8, 20], [8, 21], [7, 22],
];

const seeded = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"constellation" | "matrix">("constellation");

  // Subtle 3D tilt for the constellation stage
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const stageRotateX = useTransform(smoothY, [0, 1], [3, -3]);
  const stageRotateY = useTransform(smoothX, [0, 1], [-3, 3]);

  const categories = [
    { name: "frontend", label: "Frontend", color: "from-blue-500 to-cyan-400" },
    { name: "backend", label: "Backend (MERN)", color: "from-emerald-500 to-cyan-500" },
    { name: "database", label: "Database", color: "from-purple-500 to-pink-500" },
    { name: "testing", label: "QA & Testing", color: "from-orange-500 to-red-500" },
    { name: "tools", label: "Tools & DevOps", color: "from-cyan-500 to-blue-500" },
    { name: "languages", label: "Languages", color: "from-amber-400 to-blue-500" },
  ];

  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        left: `${seeded(i + 1) * 100}%`,
        top: `${seeded(i + 51) * 100}%`,
        size: 0.7 + seeded(i + 101) * 1.6,
        color:
          i % 3 === 0 ? "white" : i % 3 === 1 ? "rgb(34, 211, 238)" : "rgb(168, 85, 247)",
        duration: 3 + seeded(i + 151) * 4,
        delay: seeded(i + 201) * 2.5,
      })),
    []
  );

  const query = searchQuery.trim().toLowerCase();

  const isSkillActive = (skill: Skill) => {
    const matchesCategory = !selectedCategory || skill.category === selectedCategory;
    const matchesQuery =
      !query ||
      skill.name.toLowerCase().includes(query) ||
      skill.description.toLowerCase().includes(query) ||
      skill.usedFor.some((u) => u.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  };

  const filteredSkills = useMemo(
    () => skills.filter((skill) => isSkillActive(skill)),
    [selectedCategory, query]
  );

  const activeDockSkill = useMemo(() => {
    if (hoveredSkill) {
      return skills.find((s) => s.name === hoveredSkill) ?? null;
    }
    return filteredSkills[0] ?? skills[3];
  }, [hoveredSkill, filteredSkills]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setHoveredSkill(null);
  };

  return (
    <section id="skills" className="relative py-28 md:py-32 overflow-hidden" ref={ref}>
      {/* Background gradient & subtle grid */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-45"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(79, 172, 254, 0.1) 0%, rgba(168, 85, 247, 0.05) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* Scroll-parallax 3D background accents */}
      <ScrollParallax3D offset={36} className="hidden lg:block absolute top-20 right-14">
        <FloatingCube3D size={56} duration={22} color="cyan" className="opacity-80" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-28} className="hidden lg:block absolute bottom-24 left-10">
        <OrbitalAtom3D size={92} duration={15} className="opacity-70" />
      </ScrollParallax3D>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full glass border border-cosmic-cyan/35"
          >
            <Sparkles className="w-4 h-4 text-cosmic-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-cosmic-cyan">
              Technical Stack
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-display font-bold mb-5 leading-tight">
            <span className="text-gradient-cosmic italic">Skills</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary to-cosmic-blue">
              Constellation
            </span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Explore my interactive 3D tech universe — switch between Constellation Orbit and 3D Matrix view, or click any technology for details.
          </p>

          {/* Controls: Search + View Mode Switcher */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto mb-7">
            <div className="relative w-full sm:flex-1">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g., React, Docker, Selenium)..."
                aria-label="Search skills"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl glass text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-cosmic-cyan/50 transition-smooth"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear skill search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex p-1 rounded-xl glass border border-white/15">
              <button
                type="button"
                onClick={() => setViewMode("constellation")}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-smooth ${
                  viewMode === "constellation"
                    ? "bg-gradient-to-r from-cosmic-cyan to-primary text-white shadow-md"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                Constellation
              </button>
              <button
                type="button"
                onClick={() => setViewMode("matrix")}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-smooth ${
                  viewMode === "matrix"
                    ? "bg-gradient-to-r from-cosmic-cyan to-primary text-white shadow-md"
                    : "text-muted-foreground hover:text-white"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                3D Matrix
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                selectedCategory === null
                  ? "text-white"
                  : "glass text-muted-foreground hover:text-white"
              }`}
            >
              {selectedCategory === null && (
                <motion.span
                  layoutId="skillsCatPill"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-cyan to-primary shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                />
              )}
              <span className="relative z-10">All ({skills.length})</span>
            </button>

            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.name;
              const count = skills.filter((s) => s.category === cat.name).length;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                    isSelected
                      ? "text-white"
                      : "glass text-muted-foreground hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillsCatPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${cat.color} shadow-[0_0_20px_rgba(34,211,238,0.3)]`}
                    />
                  )}
                  <span className="relative z-10">
                    {cat.label} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Constellation OR 3D Matrix View */}
        <AnimatePresence mode="wait">
          {viewMode === "constellation" ? (
            <motion.div
              key="constellation"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              style={{ perspective: 1200 }}
            >
              <motion.div
                ref={stageRef}
                onMouseMove={handleStageMouseMove}
                onMouseLeave={handleStageMouseLeave}
                style={{
                  rotateX: stageRotateX,
                  rotateY: stageRotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-full h-[640px] md:h-[760px] mb-6 rounded-3xl border border-cosmic-cyan/35 bg-[#060312]/90 overflow-hidden backdrop-blur-md shadow-[0_24px_70px_-20px_rgba(34,211,238,0.22)]"
              >
                {/* Internal Cyber Grid */}
                <div aria-hidden="true" className="absolute inset-0 bg-cyber-grid opacity-30" />

                {/* Connection lines (use full skills array indices so filtering dims gracefully) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="rgb(168, 85, 247)" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>
                  {connections.map(([from, to], index) => {
                    const fromSkill = skills[from];
                    const toSkill = skills[to];
                    if (!fromSkill || !toSkill) return null;

                    const bothActive = isSkillActive(fromSkill) && isSkillActive(toSkill);
                    const isHighlighted =
                      hoveredSkill === fromSkill.name || hoveredSkill === toSkill.name;

                    return (
                      <motion.line
                        key={`${from}-${to}-${index}`}
                        x1={`${fromSkill.x}%`}
                        y1={`${fromSkill.y}%`}
                        x2={`${toSkill.x}%`}
                        y2={`${toSkill.y}%`}
                        stroke="url(#lineGradient)"
                        strokeWidth={isHighlighted ? 2.6 : 1.3}
                        strokeOpacity={isHighlighted ? 0.92 : bothActive ? 0.32 : 0.06}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{ duration: 1.4, delay: 0.25 + index * 0.02 }}
                      />
                    );
                  })}
                </svg>

                {/* Skill nodes */}
                {skills.map((skill, index) => {
                  const active = isSkillActive(skill);
                  const isHighlighted = hoveredSkill === skill.name;

                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group focus:outline-none"
                      style={{
                        left: `${skill.x}%`,
                        top: `${skill.y}%`,
                        zIndex: isHighlighted ? 30 : active ? 15 : 5,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={
                        isInView
                          ? { opacity: active ? 1 : 0.16, scale: active ? 1 : 0.82 }
                          : {}
                      }
                      transition={{
                        duration: 0.45,
                        delay: Math.min(0.4 + index * 0.02, 0.9),
                        type: "spring",
                        stiffness: 140,
                        damping: 16,
                      }}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onClick={() => setSelectedSkill(skill)}
                      aria-label={`View ${skill.name} details`}
                    >
                      {/* Ambient node glow */}
                      <motion.div
                        className={`rounded-full blur-md ${skill.color}`}
                        animate={{
                          scale: isHighlighted ? 1.5 : 1,
                          opacity: isHighlighted ? 0.85 : active ? 0.35 : 0.08,
                        }}
                        transition={{ duration: 0.25 }}
                        style={{
                          width: `${52 * skill.size}px`,
                          height: `${52 * skill.size}px`,
                        }}
                      />

                      {/* Core icon circle */}
                      <motion.div
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border bg-[#09061a]/90 backdrop-blur-sm ${
                          isHighlighted
                            ? "border-cosmic-cyan/80"
                            : "border-white/25"
                        } ${skill.color}`}
                        style={{
                          width: `${46 * skill.size}px`,
                          height: `${46 * skill.size}px`,
                          boxShadow: isHighlighted
                            ? "0 0 28px currentColor"
                            : "0 0 14px rgba(0,0,0,0.6)",
                        }}
                        animate={{ scale: isHighlighted ? 1.28 : 1 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                          {skill.icon}
                        </div>
                      </motion.div>

                      {/* Floating name pill on hover */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 whitespace-nowrap pointer-events-none transition-all duration-200 ${
                          isHighlighted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
                        }`}
                      >
                        <div className="px-3 py-1 rounded-lg bg-[#05020e]/95 border border-cosmic-cyan/40 text-xs font-bold text-white shadow-xl">
                          {skill.name}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}

                {/* Deterministic stars */}
                {stars.map((star, i) => (
                  <motion.div
                    key={`skill-star-${i}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full"
                    style={{
                      left: star.left,
                      top: star.top,
                      width: `${star.size}px`,
                      height: `${star.size}px`,
                      backgroundColor: star.color,
                    }}
                    animate={{ opacity: [0.12, 0.75, 0.12], scale: [0.6, 1.2, 0.6] }}
                    transition={{
                      duration: star.duration,
                      repeat: Infinity,
                      delay: star.delay,
                      ease: "easeInOut",
                    }}
                  />
                ))}

                {/* Live Telemetry Dock at bottom of Constellation */}
                {activeDockSkill && (
                  <div className="hidden sm:flex items-center justify-between gap-4 absolute bottom-4 left-4 right-4 z-30 glass-strong rounded-2xl px-5 py-3 border border-white/15">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`text-2xl ${activeDockSkill.color} flex-shrink-0`}>
                        {activeDockSkill.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{activeDockSkill.name}</span>
                          {activeDockSkill.experience && (
                            <span className="text-[11px] px-2 py-0.5 rounded-full bg-cosmic-cyan/15 text-cosmic-cyan font-semibold">
                              {activeDockSkill.experience}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {activeDockSkill.description} • {activeDockSkill.usedFor.join(" · ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="flex items-center gap-1" aria-label="Proficiency">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < (activeDockSkill.proficiency ?? 4)
                                ? "text-amber-400 fill-amber-400"
                                : "text-white/20"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(activeDockSkill)}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-cosmic-cyan/20 border border-white/15 text-xs font-semibold text-cosmic-cyan transition-colors"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-10"
            >
              {filteredSkills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.03, 0.35) }}
                  onClick={() => setSelectedSkill(skill)}
                  className="group cursor-pointer h-full"
                >
                  <Tilt3DCard maxTilt={8} glareOpacity={0.14} className="rounded-2xl">
                    <div className="relative h-full rounded-2xl bg-[#070512]/90 border border-white/10 p-5 hover:border-cosmic-cyan/45 transition-smooth flex flex-col">
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-2xl ${skill.color}`}>
                          {skill.icon}
                        </div>
                        {skill.experience && (
                          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cosmic-cyan/15 border border-cosmic-cyan/30 text-cosmic-cyan">
                            {skill.experience}
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg font-display font-bold text-white group-hover:text-cosmic-cyan transition-colors mb-1">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mb-4">{skill.description}</p>

                      {/* Proficiency bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-[11px] text-white/65 mb-1.5">
                          <span>Proficiency</span>
                          <span>{((skill.proficiency ?? 4) / 5) * 100}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${((skill.proficiency ?? 4) / 5) * 100}%` }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="h-full rounded-full bg-gradient-to-r from-cosmic-cyan to-primary"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {skill.usedFor.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-white/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skill Detail Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSkill(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 24 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 24 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full bg-[#070512] rounded-3xl overflow-hidden border border-cosmic-cyan/40 shadow-[0_25px_70px_rgba(34,211,238,0.25)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill modal"
                  className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-cosmic-cyan/25 flex items-center justify-center text-white border border-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="relative z-10 p-8 md:p-10">
                  <div className="flex items-start gap-6 mb-7">
                    <div className={`text-5xl md:text-6xl p-4 rounded-2xl bg-white/[0.05] border border-white/10 ${selectedSkill.color}`}>
                      {selectedSkill.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap mb-2">
                        <h3 className="text-3xl md:text-4xl font-display font-bold text-gradient-cosmic">
                          {selectedSkill.name}
                        </h3>
                        {selectedSkill.experience && (
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cosmic-cyan/15 border border-cosmic-cyan/35 text-cosmic-cyan">
                            {selectedSkill.experience}
                          </span>
                        )}
                      </div>
                      <p className="text-base text-white/80">{selectedSkill.description}</p>
                      <div className="flex items-center gap-1.5 mt-3">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < (selectedSkill.proficiency ?? 4)
                                ? "text-amber-400 fill-amber-400"
                                : "text-white/20"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1.5">
                          Mastery Level
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-cosmic-cyan mb-4">
                      Core Applications
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {selectedSkill.usedFor.map((use) => (
                        <div
                          key={use}
                          className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white/90 font-medium"
                        >
                          {use}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-cosmic-cyan to-primary text-white font-bold transition-smooth hover:shadow-[0_0_24px_rgba(34,211,238,0.4)]"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
