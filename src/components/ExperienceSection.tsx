import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, Users, Calendar, MapPin, ChevronRight, Award, Target, Zap } from "lucide-react";
import { FloatingCube3D, OrbitalAtom3D, ScrollParallax3D, Tilt3DCard } from "./Cosmic3D";

interface Experience {
  icon: React.ElementType;
  title: string;
  company: string;
  location: string;
  period: string;
  type: "intern" | "member";
  description: string;
  highlights: string[];
  technologies?: string[];
  gradient: string;
  accentColor: string;
  duration?: string;
  impact?: string;
}

const experiences: Experience[] = [
  {
    icon: Briefcase,
    title: "Web Development Intern",
    company: "CodSoft",
    location: "Remote",
    period: "Jan 2026 – Present",
    type: "intern",
    description: "Selected as a Web Development Intern under January Batch B75, specializing in building modern, responsive web applications. Currently working on real-world client projects that involve full-stack development, API integration, and performance optimization. Collaborating with a team of professionals to deliver high-quality, user-centric web solutions using cutting-edge technologies.",
    highlights: [
      "Selected as Web Development Intern under January Batch B75 - top 50 candidates",
      "Building full-stack web applications with React, TypeScript, and Node.js",
      "Designing and implementing responsive, pixel-perfect web interfaces",
      "Integrating RESTful APIs and managing state with modern frameworks",
      "Following SOLID principles and best coding practices for maintainability",
      "Collaborating in Agile environment with daily standups and code reviews",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Node.js", "API Integration", "Responsive Design", "Git", "Tailwind CSS"],
    gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
    accentColor: "from-blue-500 to-cyan-500",
    duration: "Current",
    impact: "Building production-ready web solutions contributing to 2+ live client projects",
  },
  {
    icon: Briefcase,
    title: "Frontend Development Intern",
    company: "TCIL-IT",
    location: "Hybrid, Chandigarh",
    period: "May 2025 – July 2025",
    type: "intern",
    description: "Worked as a Frontend Development Intern with TCL-IT, a leading web development agency. Collaborated with an experienced development team to create and optimize responsive websites for diverse startup and enterprise clients. Focused on enhancing user experiences, improving visual design, and ensuring optimal performance across all devices and browsers.",
    highlights: [
      "Built and optimized 5+ responsive websites from design mockups to deployment",
      "Collaborated with senior developers and UI/UX designers to enhance user interfaces",
      "Ensured 99.5% cross-browser compatibility across Chrome, Firefox, Safari, and Edge",
      "Reduced website load times by 40% through image optimization and lazy loading",
      "Implemented modern design patterns including component-based architecture",
      "Maintained 95%+ code quality through peer reviews and automated testing",
      "Documented code and created reusable component libraries for the team",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX Principles", "Figma", "Git", "Webpack", "Performance Optimization", "Accessibility (a11y)"],
    gradient: "from-purple-500/20 via-violet-500/20 to-fuchsia-500/20",
    accentColor: "from-purple-500 to-violet-500",
    duration: "3 months",
    impact: "Delivered 5+ production websites with 40% faster load times, serving 10K+ monthly users",
  },
  {
    icon: Users,
    title: "Member – C SQUARE Club",
    company: "Chandigarh University",
    location: "Chandigarh",
    period: "Apr 2024 – Present",
    type: "member",
    description: "Active member of C SQUARE Club, a prestigious coding community at Chandigarh University. Engaged in technical discussions, collaborative projects, and knowledge-sharing sessions with 200+ developers. Contributed to club initiatives including workshops, hackathons, and developer mentorship programs.",
    highlights: [
      "Actively participate in weekly technical discussions and code review sessions",
      "Collaborated on 3+ team projects and won 2 internal hackathons",
      "Mentored 10+ junior developers on web development fundamentals and best practices",
      "Organized and conducted workshops on React, APIs, and modern development tools",
      "Built strong network of 50+ peers and industry professionals",
      "Contributed to club GitHub repository with reusable components and templates",
      "Participated in competitive coding challenges and knowledge-sharing events",
    ],
    technologies: ["Teamwork", "Problem Solving", "Technical Leadership", "Mentoring", "Communication", "Project Management", "Community Building", "Knowledge Sharing"],
    gradient: "from-emerald-500/20 via-green-500/20 to-teal-500/20",
    accentColor: "from-emerald-500 to-green-500",
    duration: "9+ months",
    impact: "Mentored 10+ junior developers, led 3 community projects, organized 5+ technical workshops",
  },
];

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isExpanded, setIsExpanded] = useState(false);

  // 3D Mouse tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Tilt3DCard maxTilt={5} glareOpacity={0.12} className="rounded-3xl">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#070512]/90 backdrop-blur-xl transition-smooth group-hover:border-cosmic-cyan/45 group-hover:shadow-[0_24px_60px_-15px_rgba(34,211,238,0.22)] cursor-pointer shadow-lg"
        >
          {/* Top accent line */}
          <div className={`h-[2.5px] w-full bg-gradient-to-r ${experience.accentColor} opacity-85`} />

          {/* Subtle internal radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 group-hover:opacity-45 transition-opacity duration-500"
            style={{
              background: "radial-gradient(circle, hsl(190 95% 50% / 0.2), transparent 70%)",
            }}
          />

          {/* Animated Border Glow */}
          <div
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              boxShadow: "inset 0 0 30px rgba(0, 255, 200, 0.08)",
            }}
          />

        {/* Content */}
        <div className="relative z-10 p-8 md:p-10">
          {/* Header with Icon and Badge */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-5 flex-1">
              {/* Advanced Animated Icon */}
              <motion.div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${experience.accentColor} 
                flex items-center justify-center flex-shrink-0 text-white shadow-xl shadow-current border border-white/30
                relative overflow-hidden`}
                whileHover={{ scale: 1.2, rotate: 15, boxShadow: "0 20px 40px rgba(0,255,200,0.4)" }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <experience.icon className="w-7 h-7 relative z-10" />
              </motion.div>

              {/* Title and Company */}
              <div className="flex-1 pt-1">
                <motion.h3 
                  className="text-2xl md:text-3xl font-display font-bold mb-2 bg-gradient-to-r from-white to-white group-hover:from-cosmic-cyan group-hover:to-white bg-clip-text text-transparent transition-all"
                  whileHover={{ x: 8 }}
                >
                  {experience.title}
                </motion.h3>
                <motion.p 
                  className={`text-lg font-bold bg-gradient-to-r ${experience.accentColor} 
                  bg-clip-text text-transparent mb-1`}
                  whileHover={{ scale: 1.05 }}
                >
                  {experience.company}
                </motion.p>
              </div>
            </div>

            {/* Enhanced Status Badge */}
            <motion.div
              className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap backdrop-blur-md border
              ${
                experience.type === "intern"
                  ? "bg-blue-500/20 text-blue-300 border-blue-500/50 shadow-lg shadow-blue-500/20"
                  : "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-lg shadow-emerald-500/20"
              }`}
              whileHover={{ scale: 1.12, y: -4 }}
              animate={{ 
                opacity: [0.7, 1, 0.7],
                y: [0, -3, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {experience.type === "intern" ? "🎯 Internship" : "👥 Community"}
            </motion.div>
          </div>

          {/* Meta Information with Enhanced Design */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 pb-6 border-b border-white/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.08 }}
            >
              <Calendar className="w-5 h-5 text-cosmic-cyan flex-shrink-0" />
              <span className="text-sm font-medium text-muted-foreground">{experience.period}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.08 }}
            >
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-sm font-medium text-muted-foreground">{experience.location}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.08 }}
            >
              <Zap className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <span className="text-sm font-medium text-muted-foreground">{experience.duration}</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.08 }}
            >
              <Target className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <span className="text-sm font-medium text-muted-foreground">{experience.type === "intern" ? "Hands-on" : "Community"}</span>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p 
            className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base font-light"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {experience.description}
          </motion.p>

          {/* Impact Section with Advanced Design */}
          {experience.impact && (
            <motion.div
              className="mb-6 p-4 rounded-xl bg-gradient-to-r from-white/8 to-white/5 border border-cosmic-cyan/30 flex items-start gap-3 group/impact hover:border-cosmic-cyan/60 transition-all"
              whileHover={{ 
                backgroundColor: "rgba(0, 255, 200, 0.08)",
                boxShadow: "0 10px 30px rgba(0, 255, 200, 0.1)"
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Award className="w-5 h-5 text-cosmic-cyan flex-shrink-0 mt-0.5" />
              </motion.div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cosmic-cyan mb-1">💫 Impact</p>
                <p className="text-sm text-foreground/90 font-medium">{experience.impact}</p>
              </div>
            </motion.div>
          )}

          {/* Highlights */}
          <motion.div 
            className="mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-between gap-2 text-sm font-bold text-foreground mb-3 p-3 rounded-lg hover:bg-white/10 transition-all group/btn"
              whileHover={{ paddingRight: 20 }}
            >
              <div className="flex items-center gap-2">
                <ChevronRight className={`w-5 h-5 text-cosmic-cyan transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                <span className="bg-gradient-to-r from-white to-cosmic-cyan bg-clip-text text-transparent">
                  Key Achievements
                </span>
                <span className="text-xs">({experience.highlights.length})</span>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${experience.accentColor}/20 text-white border border-white/20`}>
                {experience.type === "intern" ? "Internship" : "Member"}
              </span>
            </motion.button>

            <motion.div
              animate={{ height: isExpanded ? "auto" : 0 }}
              initial={false}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-3 mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
                {experience.highlights.map((highlight, hIndex) => (
                  <motion.div
                    key={hIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isExpanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: hIndex * 0.08 }}
                    className="flex items-start gap-4 text-sm text-foreground/85 group/item"
                  >
                    <motion.span
                      className={`w-2.5 h-2.5 rounded-full mt-2 flex-shrink-0 
                      bg-gradient-to-r ${experience.accentColor}`}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ delay: hIndex * 0.1, duration: 1.5, repeat: Infinity }}
                    />
                    <span className="leading-relaxed">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Technologies */}
          {experience.technologies && experience.technologies.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-3">
                {experience.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.6 + techIndex * 0.05 }}
                    whileHover={{ 
                      scale: 1.12, 
                      y: -5,
                      boxShadow: "0 10px 25px rgba(0,255,200,0.2)"
                    }}
                    className={`inline-block px-4 py-2 rounded-lg text-xs font-bold
                    bg-gradient-to-r ${experience.accentColor}/15 border border-white/20 text-white/90
                    hover:border-white/40 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer
                    relative overflow-hidden group/tech`}
                  >
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${experience.accentColor} opacity-0 group-hover/tech:opacity-10`}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10">{tech}</span>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-40 h-40 opacity-15 group-hover:opacity-30 transition-opacity duration-500"
          style={{
            background: "radial-gradient(circle at bottom left, hsl(270 91% 65% / 0.28), transparent 70%)",
          }}
        />
        </div>
      </Tilt3DCard>
    </motion.div>
  );
};

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Enhanced animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -20 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="experience"
      className="relative py-32 md:py-40 overflow-hidden"
      ref={ref}
    >
      {/* Smooth GPU-composited radial glow orbs */}
      <motion.div 
        className="pointer-events-none absolute -top-32 -left-32 w-[780px] h-[780px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(190 95% 50% / 0.16) 0%, hsl(270 91% 60% / 0.08) 40%, transparent 70%)",
        }}
        animate={{ 
          y: [0, 60, 0], 
          x: [0, 30, 0],
          scale: [1, 1.08, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="pointer-events-none absolute -bottom-32 -right-32 w-[780px] h-[780px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(270 91% 65% / 0.16) 0%, hsl(190 95% 50% / 0.08) 40%, transparent 70%)",
        }}
        animate={{ 
          y: [0, -60, 0], 
          x: [0, -30, 0],
          scale: [1, 1.08, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div 
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(270 91% 65% / 0.1) 0%, transparent 65%)",
        }}
        animate={{ 
          scale: [0.9, 1.12, 0.9]
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Particle Effects */}
      <motion.div className="absolute top-20 left-10 w-2 h-2 bg-cosmic-cyan rounded-full" 
        animate={{ 
          y: [0, -30, 0],
          opacity: [0.3, 1, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div className="absolute top-40 right-20 w-3 h-3 bg-primary rounded-full" 
        animate={{ 
          y: [0, 40, 0],
          opacity: [0.2, 0.8, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div className="absolute bottom-32 left-1/3 w-2.5 h-2.5 bg-cosmic-magenta rounded-full" 
        animate={{ 
          x: [0, 30, 0],
          y: [0, -30, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      />

      <ScrollParallax3D offset={36} className="hidden lg:block absolute top-28 right-14">
        <FloatingCube3D size={56} duration={23} color="purple" className="opacity-75" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-28} className="hidden lg:block absolute bottom-28 left-12">
        <OrbitalAtom3D size={88} duration={15} className="opacity-70" />
      </ScrollParallax3D>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Enhanced Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          {/* Animated Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cosmic-cyan/20 to-primary/20 border border-cosmic-cyan/50 mb-8"
            whileHover={{ scale: 1.05, borderColor: "rgba(0, 255, 200, 0.8)" }}
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-lg"
            >
              💼
            </motion.span>
            <span className="text-sm font-semibold bg-gradient-to-r from-cosmic-cyan to-primary bg-clip-text text-transparent">
              PROFESSIONAL JOURNEY
            </span>
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-cosmic-cyan"
            />
          </motion.div>

          {/* Main Heading with Enhanced Animation */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-6 flex-wrap"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              animate={{ rotate: 360, y: [0, -10, 0] }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                y: { duration: 3, repeat: Infinity }
              }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cosmic-cyan to-primary flex items-center justify-center shadow-2xl shadow-cosmic-cyan/50"
            >
              <Briefcase className="w-6 h-6 text-white" />
            </motion.div>

            <h2 className="text-6xl md:text-8xl font-display font-black bg-gradient-to-r from-white via-cosmic-cyan via-primary to-cosmic-magenta bg-size-200 bg-clip-text text-transparent animate-gradient">
              My Work Experience
            </h2>

            <motion.div
              animate={{ rotate: -360, y: [0, -10, 0] }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                y: { duration: 3, repeat: Infinity }
              }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-cosmic-magenta flex items-center justify-center shadow-2xl shadow-primary/50"
            >
              <Award className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>

          {/* Animated Subtitle */}
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            Professional experience and community involvement, combining real-world project development 
            with continuous learning and collaboration.
          </motion.p>

          {/* Decorative Line */}
          <motion.div 
            className="h-1 bg-gradient-to-r from-transparent via-cosmic-cyan to-transparent rounded-full mt-8 max-w-xs mx-auto"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
        </motion.div>

        {/* Experience Cards with Enhanced Design */}
        <motion.div 
          className="grid md:grid-cols-1 lg:grid-cols-1 gap-12 max-w-5xl mx-auto mb-24"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <ExperienceCard
                experience={experience}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Stats Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-20"
        >
          {/* Stats Background Glow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cosmic-cyan/10 via-primary/10 to-cosmic-magenta/10 rounded-3xl blur-3xl -z-10"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { 
                label: "Internships Completed", 
                value: "2", 
                icon: "🎯", 
                color: "from-blue-500 to-cyan-500",
                description: "Real-world projects completed"
              },
              { 
                label: "Community Impact", 
                value: "100+", 
                icon: "👥", 
                color: "from-emerald-500 to-teal-500",
                description: "Developers & peers engaged"
              },
              { 
                label: "Projects Delivered", 
                value: "15+", 
                icon: "📊", 
                color: "from-purple-500 to-pink-500",
                description: "Solutions shipped to production"
              },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + index * 0.12, type: "spring", stiffness: 100 }}
                whileHover={{ 
                  scale: 1.08,
                  boxShadow: "0 30px 60px rgba(0, 200, 255, 0.3)"
                }}
                className="group"
              >
                <div className="relative p-8 rounded-3xl overflow-hidden backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-500 bg-gradient-to-br from-white/5 to-white/[0.02]">
                  {/* Animated Background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10`}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Icon with Pulse */}
                  <motion.div 
                    className="text-5xl mb-4 inline-block"
                    animate={{ 
                      scale: [1, 1.15, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    {stat.icon}
                  </motion.div>

                  {/* Value */}
                  <motion.div 
                    className={`text-5xl md:text-6xl font-display font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.8 + index * 0.12 }}
                    >
                      {stat.value}
                    </motion.div>
                  </motion.div>

                  {/* Label */}
                  <p className="text-sm font-bold uppercase tracking-widest text-foreground/80 mb-2 group-hover:text-white transition-colors">
                    {stat.label}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground group-hover:text-foreground/60 transition-colors">
                    {stat.description}
                  </p>

                  {/* Decorative Border Animation */}
                  <motion.div
                    className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100`}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-20 text-center"
        >
          <p className="text-muted-foreground mb-6">Interested in collaborating or learning more about my experience?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cosmic-cyan to-primary font-bold text-white shadow-2xl shadow-cosmic-cyan/50 hover:shadow-cosmic-cyan/75 transition-all duration-300"
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
