import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Card } from "./ui/card";
import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiTypescript, SiTailwindcss, SiRedux,
  SiNodedotjs, SiExpress, SiPostman, SiMongodb, SiMongoose, SiPostgresql, SiFirebase,
  SiPython, SiCplusplus, SiGit, SiGithub, SiDocker, 
  SiSelenium, SiJunit5, SiApachemaven
} from "react-icons/si";
import { Beaker, Send, Code, Coffee, X } from "lucide-react";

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
  // Frontend (Upper left cluster - well spaced)
  { name: "HTML", x: 12, y: 10, color: "text-orange-500", size: 1.2, icon: <SiHtml5 />, category: "frontend", proficiency: 5, description: "HyperText Markup Language", usedFor: ["Web Structure", "Semantic HTML", "Accessibility"], experience: "5+ years" },
  { name: "CSS", x: 22, y: 8, color: "text-blue-400", size: 1.15, icon: <SiCss3 />, category: "frontend", proficiency: 5, description: "Cascading Style Sheets", usedFor: ["Styling", "Animations", "Responsive Design"], experience: "5+ years" },
  { name: "JavaScript", x: 32, y: 10, color: "text-yellow-400", size: 1.25, icon: <SiJavascript />, category: "frontend", proficiency: 5, description: "Dynamic Web Scripting", usedFor: ["DOM Manipulation", "Event Handling", "ES6+ Features"], experience: "5+ years" },
  { name: "React", x: 45, y: 12, color: "text-cyan-400", size: 1.35, icon: <SiReact />, category: "frontend", proficiency: 5, description: "Facebook's UI Library", usedFor: ["Component Development", "State Management", "Hooks"], experience: "4+ years" },
  { name: "TypeScript", x: 35, y: 28, color: "text-blue-600", size: 1.1, icon: <SiTypescript />, category: "frontend", proficiency: 4, description: "Typed JavaScript Superset", usedFor: ["Type Safety", "Better IDE Support", "Large Projects"], experience: "3+ years" },
  { name: "Tailwind", x: 18, y: 38, color: "text-cyan-500", size: 1.05, icon: <SiTailwindcss />, category: "frontend", proficiency: 5, description: "Utility-First CSS Framework", usedFor: ["Rapid Styling", "Responsive Design", "Design Systems"], experience: "3+ years" },
  { name: "Redux", x: 28, y: 22, color: "text-purple-500", size: 1, icon: <SiRedux />, category: "frontend", proficiency: 4, description: "State Management Library", usedFor: ["Global State", "Predictable Updates", "DevTools"], experience: "3+ years" },
  
  // Backend/Node (Center - well distributed)
  { name: "Node.js", x: 55, y: 15, color: "text-green-500", size: 1.3, icon: <SiNodedotjs />, category: "backend", proficiency: 5, description: "JavaScript Runtime", usedFor: ["Server Development", "APIs", "Real-time Apps"], experience: "4+ years" },
  { name: "Express", x: 55, y: 35, color: "text-gray-300", size: 1.25, icon: <SiExpress />, category: "backend", proficiency: 5, description: "Minimal Web Framework", usedFor: ["REST APIs", "Middleware", "Routing"], experience: "4+ years" },
  { name: "REST API", x: 50, y: 55, color: "text-cosmic-blue", size: 1.1, icon: <Send className="w-full h-full" />, category: "backend", proficiency: 5, description: "Representational State Transfer", usedFor: ["HTTP Methods", "Resource Design", "API Architecture"], experience: "4+ years" },
  { name: "Authentication", x: 70, y: 28, color: "text-cosmic-cyan", size: 1, icon: <SiNodedotjs />, category: "backend", proficiency: 4, description: "User Verification Systems", usedFor: ["JWT", "OAuth", "Sessions"], experience: "3+ years" },
  { name: "Middleware", x: 70, y: 48, color: "text-primary", size: 0.95, icon: <SiExpress />, category: "backend", proficiency: 4, description: "Request/Response Processing", usedFor: ["Logging", "Validation", "Error Handling"], experience: "3+ years" },
  
  // Database (Right center - evenly spaced)
  { name: "MongoDB", x: 82, y: 16, color: "text-green-600", size: 1.25, icon: <SiMongodb />, category: "database", proficiency: 5, description: "NoSQL Document Database", usedFor: ["Flexible Schema", "Scalability", "Aggregation"], experience: "4+ years" },
  { name: "Mongoose", x: 82, y: 34, color: "text-red-500", size: 1.05, icon: <SiMongoose />, category: "database", proficiency: 4, description: "MongoDB Object Modeler", usedFor: ["Schema Validation", "Middleware", "Population"], experience: "3+ years" },
  { name: "PostgreSQL", x: 82, y: 52, color: "text-blue-700", size: 1, icon: <SiPostgresql />, category: "database", proficiency: 3, description: "Advanced SQL Database", usedFor: ["Complex Queries", "ACID Compliance", "Relationships"], experience: "2+ years" },
  { name: "Firebase", x: 82, y: 68, color: "text-yellow-500", size: 0.95, icon: <SiFirebase />, category: "database", proficiency: 4, description: "Google's Real-time Platform", usedFor: ["Real-time Sync", "Authentication", "Hosting"], experience: "2+ years" },
  
  // Languages (Right side - balanced)
  { name: "Python", x: 92, y: 12, color: "text-blue-500", size: 1.15, icon: <SiPython />, category: "languages", proficiency: 4, description: "Versatile Programming Language", usedFor: ["Scripting", "Automation", "Data Analysis"], experience: "3+ years" },
  { name: "Java", x: 92, y: 32, color: "text-orange-600", size: 1.1, icon: <Coffee className="w-full h-full" />, category: "languages", proficiency: 4, description: "Enterprise Java Programming", usedFor: ["OOP", "JUnit Testing", "Backend"], experience: "2+ years" },
  { name: "C++", x: 92, y: 50, color: "text-blue-600", size: 1, icon: <SiCplusplus />, category: "languages", proficiency: 3, description: "System-Level Programming", usedFor: ["Performance", "Algorithms", "DSA"], experience: "1+ years" },
  
  // Tools (Bottom - well distributed)
  { name: "Git", x: 72, y: 82, color: "text-red-600", size: 1.05, icon: <SiGit />, category: "tools", proficiency: 5, description: "Version Control System", usedFor: ["Repository Management", "Branching", "Collaboration"], experience: "4+ years" },
  { name: "GitHub", x: 88, y: 85, color: "text-gray-300", size: 1.05, icon: <SiGithub />, category: "tools", proficiency: 5, description: "Code Hosting Platform", usedFor: ["Source Control", "Collaboration", "CI/CD"], experience: "4+ years" },
  { name: "Docker", x: 62, y: 70, color: "text-blue-500", size: 0.95, icon: <SiDocker />, category: "tools", proficiency: 3, description: "Container Platform", usedFor: ["Containerization", "Deployment", "Environments"], experience: "2+ years" },
  { name: "VS Code", x: 45, y: 75, color: "text-cyan-400", size: 0.9, icon: <Code className="w-full h-full" />, category: "tools", proficiency: 5, description: "Code Editor", usedFor: ["Development", "Extensions", "Debugging"], experience: "4+ years" },
  
  // Testing Skills (Bottom left - well organized)
  { name: "Selenium", x: 28, y: 60, color: "text-green-500", size: 1.15, icon: <SiSelenium />, category: "testing", proficiency: 5, description: "Browser Automation Tool", usedFor: ["UI Testing", "Cross-browser", "Automation"], experience: "3+ years" },
  { name: "JUnit", x: 15, y: 70, color: "text-red-600", size: 1, icon: <SiJunit5 />, category: "testing", proficiency: 4, description: "Java Testing Framework", usedFor: ["Unit Testing", "Test Annotations", "Assertions"], experience: "2+ years" },
  { name: "API Testing", x: 55, y: 65, color: "text-orange-500", size: 1.05, icon: <Beaker className="w-full h-full" />, category: "testing", proficiency: 5, description: "REST API Validation", usedFor: ["Endpoint Testing", "Response Validation", "Status Codes"], experience: "3+ years" },
  { name: "Maven", x: 28, y: 82, color: "text-red-700", size: 1, icon: <SiApachemaven />, category: "testing", proficiency: 4, description: "Build Management Tool", usedFor: ["Project Structure", "Dependencies", "Building"], experience: "2+ years" },
  { name: "TestNG", x: 12, y: 82, color: "text-orange-600", size: 0.95, icon: <Beaker className="w-full h-full" />, category: "testing", proficiency: 4, description: "Advanced Testing Framework", usedFor: ["Parallel Testing", "Data-driven", "Reports"], experience: "2+ years" },
  { name: "Postman", x: 72, y: 62, color: "text-orange-400", size: 0.95, icon: <SiPostman />, category: "testing", proficiency: 5, description: "API Development Tool", usedFor: ["API Testing", "Collections", "Documentation"], experience: "3+ years" },
];

// Constellation connections - well organized and balanced
const connections = [
  // Frontend cluster
  [0, 1], [1, 2], [2, 3], // HTML -> CSS -> JS -> React
  [3, 4], [4, 6], // React -> TypeScript -> Redux
  [2, 3], [3, 5], // JS & React -> Tailwind
  
  // Frontend to Backend
  [3, 7], [2, 7], // React & JS -> Node.js
  [6, 8], // Redux -> Express
  
  // Backend cluster
  [7, 8], [8, 9], [9, 10], // Node -> Express -> REST API -> Auth
  [8, 11], // Express -> Middleware
  
  // Database connections
  [8, 12], [12, 13], // Express -> MongoDB -> Mongoose
  [9, 12], // REST API -> MongoDB
  [8, 14], [8, 15], // Express -> PostgreSQL & Firebase
  
  // Testing connections (well integrated)
  [24, 25], // Selenium -> JUnit
  [9, 26], // REST API -> API Testing
  [26, 28], // API Testing -> Postman
  [25, 27], // JUnit -> Maven
  [27, 29], // Maven -> TestNG
  [2, 24], // JS -> Selenium
  [18, 24], // Java -> Selenium
  
  // Languages connections
  [16, 17], // Python -> Java
  [17, 18], // Java -> C++
  [16, 7], // Python -> Node.js
  [18, 24], // Java -> Selenium
  
  // Tools connections
  [8, 20], [8, 21], // Express -> Git & GitHub
  [8, 22], // Express -> Docker
  [7, 23], // Node.js -> VS Code
];

// Floating particles
const FloatingParticle = ({ delay }: { delay: number }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDuration = 3 + Math.random() * 4;
  
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary/40"
      style={{ left: `${randomX}%`, top: `${randomY}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.6, 0],
        scale: [0, 1, 0],
        y: [-20, 20],
      }}
      transition={{
        duration: randomDuration,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
      }}
    />
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const categories = [
    { name: "frontend", label: "Frontend", color: "from-blue-500 to-cyan-400" },
    { name: "backend", label: "Backend (MERN)", color: "from-green-500 to-cyan-500" },
    { name: "database", label: "Database", color: "from-purple-500 to-pink-500" },
    { name: "testing", label: "QA & Testing", color: "from-orange-500 to-red-500" },
    { name: "tools", label: "Tools & DevOps", color: "from-cyan-500 to-blue-500" },
    { name: "languages", label: "Languages", color: "from-yellow-500 to-blue-500" },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const section = document.getElementById('skills');
      if (section) {
        const rect = section.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePos({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const filteredSkills = selectedCategory 
    ? skills.filter(s => s.category === selectedCategory)
    : skills;

  return (
    <section id="skills" className="relative py-20 overflow-hidden" ref={ref}>
      {/* Premium background with multiple layers */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/97 to-background" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(169, 169, 169, 0.05) 25%, rgba(169, 169, 169, 0.05) 26%, transparent 27%, transparent 74%, rgba(169, 169, 169, 0.05) 75%, rgba(169, 169, 169, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(169, 169, 169, 0.05) 25%, rgba(169, 169, 169, 0.05) 26%, transparent 27%, transparent 74%, rgba(169, 169, 169, 0.05) 75%, rgba(169, 169, 169, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px'
        }} />
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 opacity-40" style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(79, 172, 254, 0.08) 0%, transparent 70%)'
        }} />
      </div>
      
      {/* Nebula glow following mouse */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full pointer-events-none"
        animate={{
          left: `${mousePos.x - 20}%`,
          top: `${mousePos.y - 40}%`,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 40 }}
        style={{
          background: 'radial-gradient(circle, rgba(79, 172, 254, 0.1) 0%, rgba(34, 211, 238, 0.05) 40%, transparent 70%)',
          filter: 'blur(60px)'
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.15} />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-4 px-4 py-2 rounded-full border border-cosmic-cyan/30 bg-cosmic-cyan/10 backdrop-blur-sm"
          >
            <span className="text-sm font-semibold text-cosmic-cyan">Technical Stack</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight">
            <motion.span 
              className="text-gradient-cosmic italic inline-block"
              animate={{ rotate: [0, 1, -1, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Skills
            </motion.span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-primary to-cosmic-blue">Constellation</span>
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            A carefully curated collection of technologies and frameworks. 
            <span className="block mt-2 text-cosmic-cyan font-semibold">Full-Stack MERN Developer</span>
          </p>

          {/* Category Filter with enhanced styling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 md:gap-3"
          >
            <motion.button
              onClick={() => setSelectedCategory(null)}
              className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                selectedCategory === null
                  ? "bg-gradient-to-r from-cosmic-cyan to-cosmic-blue text-background shadow-lg shadow-cosmic-cyan/30"
                  : "border border-primary/40 text-primary/80 hover:border-cosmic-cyan/60 hover:text-cosmic-cyan bg-background/30 backdrop-blur-sm"
              }`}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              All Skills
            </motion.button>
            {categories.map((cat, idx) => (
              <motion.button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35 + idx * 0.05 }}
                className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
                  selectedCategory === cat.name
                    ? `bg-gradient-to-r ${cat.color} text-background shadow-lg`
                    : "border border-primary/40 text-primary/80 hover:border-cosmic-cyan/60 hover:text-cosmic-cyan bg-background/30 backdrop-blur-sm"
                }`}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Main Constellation Canvas */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full h-[700px] md:h-[800px] mb-16 rounded-3xl border-2 border-cosmic-cyan/50 bg-gradient-to-br from-cosmic-cyan/8 via-background to-cosmic-blue/8 overflow-hidden backdrop-blur-md shadow-2xl"
          style={{
            boxShadow: "inset 0 0 30px rgba(0, 200, 255, 0.15), 0 0 50px rgba(0, 200, 255, 0.3)"
          }}
        >
          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(0, 200, 255)" stopOpacity="0.4" />
                <stop offset="50%" stopColor="rgb(100, 150, 255)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="rgb(0, 200, 255)" stopOpacity="0.3" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              </filter>
            </defs>
            {connections.map(([from, to], index) => {
              if (from >= filteredSkills.length || to >= filteredSkills.length) return null;
              
              const fromSkill = skills[from];
              const toSkill = skills[to];
              const isHighlighted = hoveredSkill === fromSkill.name || hoveredSkill === toSkill.name;
              const isFiltered = selectedCategory && (fromSkill.category !== selectedCategory && toSkill.category !== selectedCategory);
              
              return (
                <motion.line
                  key={index}
                  x1={`${fromSkill.x}%`}
                  y1={`${fromSkill.y}%`}
                  x2={`${toSkill.x}%`}
                  y2={`${toSkill.y}%`}
                  stroke="url(#lineGradient)"
                  strokeWidth={isHighlighted ? 3 : 1.5}
                  strokeOpacity={isHighlighted ? 0.8 : isFiltered ? 0.08 : 0.35}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 2, delay: 0.4 + index * 0.03 }}
                  filter={isHighlighted ? "url(#glow)" : "url(#softGlow)"}
                  style={{ filter: isHighlighted ? "url(#glow)" : "none" }}
                />
              );
            })}
          </svg>

          {/* Skill nodes */}
          {filteredSkills.map((skill, index) => {
            const isVisible = !selectedCategory || skill.category === selectedCategory;
            const isHighlighted = hoveredSkill === skill.name;
            const isSelected = selectedSkill?.name === skill.name;
            
            return (
              <motion.div
                key={skill.name}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: isVisible ? 1 : 0.2, scale: 1 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.9 + index * 0.04,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => setSelectedSkill(skill)}
              >
                {/* Glow effect - simplified */}
                <motion.div
                  className={`absolute inset-0 rounded-full blur-lg ${skill.color}`}
                  animate={{
                    scale: isHighlighted ? [1, 1.5, 1] : [0.95, 1.05, 0.95],
                    opacity: isHighlighted ? 0.8 : 0.3,
                  }}
                  transition={{ 
                    duration: isHighlighted ? 0.4 : 3, 
                    ease: "easeInOut",
                    repeat: isHighlighted ? 0 : Infinity
                  }}
                  style={{ 
                    width: `${55 * skill.size}px`, 
                    height: `${55 * skill.size}px`,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                />

                {/* Core icon - clean and dynamic */}
                <motion.div
                  className={`absolute flex items-center justify-center backdrop-blur-sm border border-white/30 rounded-full ${skill.color}`}
                  style={{ 
                    left: '50%', 
                    top: '50%', 
                    transform: 'translate(-50%, -50%)',
                    width: `${50 * skill.size}px`,
                    height: `${50 * skill.size}px`,
                    boxShadow: `0 0 20px currentColor`,
                  }}
                  animate={{
                    scale: isHighlighted ? 1.4 : 1,
                    boxShadow: isHighlighted 
                      ? `0 0 35px currentColor, inset 0 0 20px currentColor` 
                      : `0 0 20px currentColor`,
                  }}
                  transition={{
                    scale: { duration: 0.3 },
                    boxShadow: { duration: 0.3 }
                  }}
                  whileHover={{ scale: 1.3 }}
                >
                  <div className="w-6 h-6 flex items-center justify-center">
                    {skill.icon}
                  </div>
                </motion.div>

                {/* Skill name with tooltip - hidden by default, shows on hover */}
                <motion.div
                  className="absolute whitespace-nowrap pointer-events-none"
                  style={{ 
                    marginTop: `${32 * skill.size}px`,
                  }}
                  animate={{
                    y: isHighlighted ? -6 : 0,
                    opacity: isHighlighted ? 1 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.div
                    className={`font-bold ${skill.color} text-center px-3 py-1.5 rounded-lg backdrop-blur-md text-white`}
                    style={{ 
                      fontSize: `${0.9 * skill.size}rem`,
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      border: `1.5px solid rgba(255, 255, 255, 0.4)`
                    }}
                  >
                    {skill.name}
                  </motion.div>
                  
                  {/* Click hint */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: isHighlighted ? 1 : 0, 
                      scale: isHighlighted ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                    className="text-xs text-cosmic-cyan mt-2 font-semibold text-center"
                  >
                    Click for details
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Decorative stars */}
          {[...Array(60)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${0.5 + Math.random() * 1.5}px`,
                height: `${0.5 + Math.random() * 1.5}px`,
                backgroundColor: ['white', 'rgb(0, 200, 255)', 'rgb(100, 150, 255)'][Math.floor(Math.random() * 3)],
              }}
              animate={{
                opacity: [0.1, 0.7, 0.1],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>

        {/* Skill Detail Modal */}
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-gradient-to-br from-slate-900 via-slate-900/95 to-cosmic-cyan/10 rounded-2xl overflow-hidden border border-cosmic-cyan/40 shadow-2xl shadow-cosmic-cyan/30"
            >
              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedSkill(null)}
                className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-cyan/40 to-primary/40 hover:from-cosmic-cyan/60 hover:to-primary/60 flex items-center justify-center text-white border border-cosmic-cyan/60 transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </motion.button>

              {/* Modal Content */}
              <div className="relative z-10 p-8 md:p-10">
                {/* Header */}
                <motion.div className="mb-8">
                  <div className="flex items-start gap-6 mb-6">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className={`text-6xl ${selectedSkill.color}`}
                    >
                      {selectedSkill.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-4xl font-bold bg-gradient-to-r from-white via-cosmic-cyan to-primary bg-clip-text text-transparent mb-3">
                        {selectedSkill.name}
                      </h3>
                      <p className="text-lg text-white/80 font-medium">{selectedSkill.description}</p>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100px" }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-1 bg-gradient-to-r from-cosmic-cyan to-primary rounded-full mt-4"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Used For Section */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-cosmic-cyan"></div>
                    What is it used for?
                  </h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {selectedSkill.usedFor.map((use, idx) => (
                      <motion.div
                        key={use}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + idx * 0.05 }}
                        className="p-4 rounded-lg bg-gradient-to-r from-cosmic-cyan/10 to-primary/10 border border-cosmic-cyan/30 backdrop-blur"
                      >
                        <p className="text-base text-white/90 font-medium">{use}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Action Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSkill(null)}
                    className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-cosmic-cyan to-primary hover:from-cosmic-cyan/90 hover:to-primary/90 text-black font-bold transition-all duration-300 shadow-lg shadow-cosmic-cyan/50"
                  >
                    Close
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
