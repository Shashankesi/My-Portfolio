import { motion, useInView, AnimatePresence } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { ExternalLink, Github, Code2, Zap, Linkedin, Search, X } from "lucide-react";
import { Button } from "./ui/button";
import { FloatingCube3D, ScrollParallax3D, Tilt3DCard } from "./Cosmic3D";

// Import project images
import skinCareImg from "../project-image/skin-Care.png";
import jobPortalImg from "../project-image/Job-portal.png";
import wanderlustImg from "../project-image/Wanderlust.png";
import sensAiImg from "../project-image/SensAi.png";
import ecommerceImg from "../project-image/ecommerce.png";
import testingImg from "../project-image/testing.png";
import pokemonImg from "../project-image/pokemon.png";
import doraemonImg from "../project-image/Doaremon.png";
import sinchanImg from "../project-image/Sinchan.png";
import dataDashboardImg from "../project-image/Data Dashboard.png";
import chaiWebsiteImg from "../project-image/chai-Website.png";
import restaurantImg from "../project-image/Restaurant.png";
import fotogenicImg from "../project-image/Fotogenic.png";
import civicGreenNetImg from "../project-image/Civic_Green_Net.png";

interface Project {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  gradient: string;
  category?: string;
  rating?: number;
}

const projects: Project[] = [
  {
    title: "Civic Green Net",
    description: "AI-powered civic governance platform enabling geo-tagged issue reporting, live GIS mapping, and real-time municipal resolution tracking.",
    image: civicGreenNetImg,
    techStack: ["React", "AI", "GIS Maps", "Real-Time"],
    liveUrl: "https://civicgreennet.dev",
    gradient: "from-emerald-500/20 via-green-500/20 to-teal-500/20",
    category: "Civic Tech",
    rating: 4.9,
  },
  {
    title: "Skin Care Website",
    description: "A modern e-commerce platform for skincare products with beautiful UI and seamless shopping experience.",
    image: skinCareImg,
    techStack: ["React", "Tailwind", "Node.js"],
    liveUrl: "https://skin-care-black.vercel.app/",
    gradient: "from-pink-500/20 via-purple-500/20 to-violet-500/20",
    category: "E-Commerce",
    rating: 4.8,
  },
  {
    title: "Job Portal",
    description: "Full-featured job portal connecting employers with talented job seekers. Includes search, filters, and applications.",
    image: jobPortalImg,
    techStack: ["MERN", "JWT Auth", "MongoDB"],
    liveUrl: "https://job-portal-opal-nu.vercel.app/",
    gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
    category: "Web App",
    rating: 4.9,
  },
  {
    title: "E-commerce Platform",
    description: "Complete e-commerce solution with cart, checkout, payments, and order management system.",
    image: ecommerceImg,
    techStack: ["React", "Node.js", "Stripe"],
    liveUrl: "https://e-commerce-rose-two.vercel.app/",
    gradient: "from-orange-500/20 via-amber-500/20 to-yellow-500/20",
    category: "E-Commerce",
    rating: 4.7,
  },
  {
    title: "Wanderlust",
    description: "Travel website helping users discover and book amazing destinations worldwide with immersive experiences.",
    image: wanderlustImg,
    techStack: ["Node.js", "Express", "MongoDB"],
    liveUrl: "https://wanderlust-1-ieit.onrender.com/",
    gradient: "from-emerald-500/20 via-green-500/20 to-lime-500/20",
    category: "Travel",
    rating: 4.6,
  },
  {
    title: "SensAI",
    description: "AI-powered application leveraging cutting-edge technology to deliver intelligent solutions and insights.",
    image: sensAiImg,
    techStack: ["React", "OpenAI", "Python"],
    liveUrl: "https://sensai-bysamee.vercel.app/",
    gradient: "from-violet-500/20 via-purple-500/20 to-fuchsia-500/20",
    category: "AI/ML",
    rating: 5.0,
  },
  {
    title: "Keyword-Driven Testing Framework",
    description: "Advanced automation testing framework for Amazon website using Selenium WebDriver with keyword-driven approach for scalable test automation.",
    image: testingImg,
    techStack: ["Selenium", "Java", "TestNG", "Maven"],
    linkedinUrl: "https://www.linkedin.com/posts/shashank-kumar-846b24289_softwaretesting-automationtesting-java-activity-7392434287230369792-25Y4?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEYclbYBUjywA0X2nc0xYMfG0v8FHDoPBHc",
    githubUrl: "https://github.com/Shashankesi",
    gradient: "from-cyan-500/20 via-blue-500/20 to-indigo-500/20",
    category: "Testing",
    rating: 4.8,
  },
  {
    title: "Pokémon Legacy",
    description: "Pokémon-themed interactive website with character showcase, advanced filtering, and immersive UI design.",
    image: pokemonImg,
    techStack: ["React", "Tailwind", "API"],
    liveUrl: "https://pok-mon-legacy.vercel.app/",
    gradient: "from-yellow-500/20 via-red-500/20 to-orange-500/20",
    category: "Frontend",
    rating: 4.7,
  },
  {
    title: "Doraemon Website",
    description: "Cartoon-themed website dedicated to Doraemon with character profiles, episodes, and interactive content.",
    image: doraemonImg,
    techStack: ["React", "TypeScript", "Tailwind"],
    liveUrl: "https://cartoon-website.vercel.app/",
    gradient: "from-blue-500/20 via-cyan-500/20 to-indigo-500/20",
    category: "Frontend",
    rating: 4.6,
  },
  {
    title: "Shin-chan Universe",
    description: "Interactive website showcasing Shin-chan characters with playful animations and engaging user experience.",
    image: sinchanImg,
    techStack: ["React", "Framer Motion", "Tailwind"],
    liveUrl: "https://v0-shinchan-universe-website.vercel.app/",
    gradient: "from-pink-500/20 via-rose-500/20 to-red-500/20",
    category: "Animation",
    rating: 4.8,
  },
  {
    title: "Interactive Data Dashboard",
    description: "Comprehensive data visualization dashboard with real-time analytics, charts, and interactive filtering capabilities.",
    image: dataDashboardImg,
    techStack: ["React", "Chart.js", "TypeScript"],
    liveUrl: "https://v0-interactive-data-dashboard-theta.vercel.app/",
    gradient: "from-purple-500/20 via-violet-500/20 to-indigo-500/20",
    category: "Dashboard",
    rating: 4.9,
  },
  {
    title: "Chai Website",
    description: "Modern website for chai beverages featuring product showcase, recipes, and online ordering system.",
    image: chaiWebsiteImg,
    techStack: ["React", "Node.js", "MongoDB"],
    liveUrl: "https://chai-website-gamma.vercel.app/",
    gradient: "from-amber-500/20 via-orange-500/20 to-yellow-500/20",
    category: "E-Commerce",
    rating: 4.7,
  },
  {
    title: "Restaurant Website",
    description: "Full-featured restaurant website with menu, reservations, and online food ordering capabilities.",
    image: restaurantImg,
    techStack: ["React", "Node.js", "Stripe"],
    liveUrl: "https://restaurant-website-esi.netlify.app/",
    gradient: "from-red-500/20 via-pink-500/20 to-rose-500/20",
    category: "E-Commerce",
    rating: 4.8,
  },
  {
    title: "Photogenic Website",
    description: "Photography portfolio and image showcase platform with advanced gallery features and lightbox functionality.",
    image: fotogenicImg,
    techStack: ["React", "Tailwind", "ImageKit"],
    liveUrl: "https://photogenic-esi.netlify.app/",
    gradient: "from-emerald-500/20 via-teal-500/20 to-cyan-500/20",
    category: "Portfolio",
    rating: 4.9,
  },
  {
    title: "Hotel Room Booking",
    description: "Comprehensive hotel booking system with room selection, availability calendar, and secure payment integration.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    techStack: ["React", "Express", "MongoDB"],
    liveUrl: "https://hotel-esi.netlify.app/",
    gradient: "from-blue-500/20 via-indigo-500/20 to-purple-500/20",
    category: "Booking",
    rating: 4.7,
  },
  {
    title: "Admin Dashboard",
    description: "Professional admin dashboard with user management, analytics, charts, and comprehensive control panel.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    techStack: ["React", "Redux", "Tailwind"],
    liveUrl: "https://admin-dashboard-esi.netlify.app/",
    gradient: "from-slate-500/20 via-gray-500/20 to-zinc-500/20",
    category: "Dashboard",
    rating: 4.8,
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  // Get category color scheme
  const getCategoryStyles = (category?: string) => {
    const categoryMap: Record<string, { bg: string; border: string; text: string }> = {
      "E-Commerce": { bg: "bg-gradient-to-r from-orange-400 to-orange-500", border: "border-orange-600", text: "text-orange-950 font-black" },
      "Web App": { bg: "bg-gradient-to-r from-blue-400 to-blue-500", border: "border-blue-600", text: "text-blue-950 font-black" },
      "Travel": { bg: "bg-gradient-to-r from-green-400 to-green-500", border: "border-green-600", text: "text-green-950 font-black" },
      "AI/ML": { bg: "bg-gradient-to-r from-purple-400 to-purple-500", border: "border-purple-600", text: "text-purple-950 font-black" },
      "Testing": { bg: "bg-gradient-to-r from-cyan-400 to-cyan-500", border: "border-cyan-600", text: "text-cyan-950 font-black" },
      "Frontend": { bg: "bg-gradient-to-r from-pink-400 to-pink-500", border: "border-pink-600", text: "text-pink-950 font-black" },
      "Animation": { bg: "bg-gradient-to-r from-red-400 to-red-500", border: "border-red-600", text: "text-red-950 font-black" },
      "Dashboard": { bg: "bg-gradient-to-r from-indigo-400 to-indigo-500", border: "border-indigo-600", text: "text-indigo-950 font-black" },
      "Portfolio": { bg: "bg-gradient-to-r from-teal-400 to-teal-500", border: "border-teal-600", text: "text-teal-950 font-black" },
      "Booking": { bg: "bg-gradient-to-r from-violet-400 to-violet-500", border: "border-violet-600", text: "text-violet-950 font-black" },
      "Civic Tech": { bg: "bg-gradient-to-r from-emerald-400 to-green-500", border: "border-emerald-600", text: "text-emerald-950 font-black" },
    };
    return categoryMap[category || ""] || { bg: "bg-gradient-to-r from-gray-400 to-gray-500", border: "border-gray-600", text: "text-gray-950 font-black" };
  };

  const categoryStyles = getCategoryStyles(project.category);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.55, 
        delay: Math.min(index * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Tilt3DCard maxTilt={7} glareOpacity={0.14} className="rounded-2xl">
        {/* Card Container */}
        <div className="relative h-full rounded-2xl overflow-hidden bg-[#070512]/85 border border-white/10 backdrop-blur-md transition-smooth group-hover:border-cosmic-cyan/45 group-hover:shadow-[0_24px_55px_-15px_rgba(34,211,238,0.24)]">
        
        {/* Image Container */}
        <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-b from-white/5 to-white/0">
          {/* Image with smooth zoom on hover */}
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent group-hover:from-slate-900/80 transition-all duration-300" />

          {/* Badges - Top Right */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-20" style={{ transform: "translateZ(20px)" }}>
            {project.rating && (
              <div className="flex items-center gap-1 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-300 shadow-lg shadow-amber-500/60 border-2 border-amber-200">
                <span className="text-xs font-black text-amber-950">⭐ {project.rating}</span>
              </div>
            )}
          </div>

          {/* Category Badge - Top Left - HIGHLY VISIBLE */}
          {project.category && (
            <div className={`absolute top-4 left-4 z-20 px-4 py-2 rounded-full border-2 shadow-lg ${categoryStyles.bg} ${categoryStyles.border}`} style={{ transform: "translateZ(20px)" }}>
              <span className={`text-xs font-black uppercase tracking-widest ${categoryStyles.text}`}>{project.category}</span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-5 md:p-6 flex flex-col h-[calc(100%-12rem)] md:h-[calc(100%-14rem)]">
          {/* Title */}
          <h4 className="text-lg md:text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-cosmic-cyan transition-colors duration-300">
            {project.title}
          </h4>

          {/* Description */}
          <p className="text-sm text-white/70 mb-4 flex-1 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-4 pb-4 border-b border-white/10">
            <div className="flex flex-wrap gap-2">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-white/80 font-medium hover:bg-white/20 transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="text-xs px-2.5 py-1 rounded-md bg-cosmic-cyan/10 border border-cosmic-cyan/30 text-cosmic-cyan/80 font-medium">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-auto relative z-20">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-3 py-2.5 rounded-lg bg-gradient-to-r from-cosmic-cyan to-primary text-white font-bold text-xs md:text-sm flex items-center justify-center gap-1.5 hover:shadow-lg hover:shadow-cosmic-cyan/40 transition-all duration-300"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Live</span>
              </a>
            )}
            
            {project.linkedinUrl && (
              <a
                href={project.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-3 py-2.5 rounded-lg bg-blue-500/20 border border-blue-400/50 text-blue-200 font-bold text-xs md:text-sm flex items-center justify-center gap-1.5 hover:bg-blue-500/30 transition-all duration-300"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Post</span>
              </a>
            )}
            
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white font-bold text-xs md:text-sm flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                title="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Gradient Overlay on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 pointer-events-none transition-opacity duration-300 rounded-2xl`} />
        </div>
      </Tilt3DCard>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean) as string[]))],
    []
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        (project.category?.toLowerCase().includes(query) ?? false) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="relative py-28 md:py-36 overflow-hidden" ref={ref}>
      {/* Smooth GPU-composited radial glow orbs */}
      <motion.div 
        className="pointer-events-none absolute -top-40 -right-40 w-[850px] h-[850px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(190 95% 50% / 0.16) 0%, hsl(270 91% 65% / 0.08) 40%, transparent 70%)",
        }}
        animate={{ 
          y: [0, 60, 0], 
          x: [0, 30, 0],
          scale: [1, 1.08, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
      />
      <motion.div 
        className="pointer-events-none absolute -bottom-40 -left-40 w-[780px] h-[780px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(270 91% 65% / 0.16) 0%, hsl(270 91% 60% / 0.08) 40%, transparent 70%)",
        }}
        animate={{ 
          y: [0, -60, 0], 
          x: [0, -30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 3, repeatType: "loop" }}
      />
      <motion.div 
        className="pointer-events-none absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, hsl(270 91% 65% / 0.1) 0%, transparent 65%)",
        }}
        animate={{ 
          scale: [0.9, 1.12, 0.9]
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", repeatType: "loop" }}
      />

      {/* Floating particles */}
      <motion.div className="absolute top-32 right-1/4 w-3 h-3 bg-cosmic-cyan rounded-full will-change-transform" 
        animate={{ 
          y: [0, -50, 0],
          opacity: [0.3, 1, 0.3],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "loop" }}
      />
      <motion.div className="absolute bottom-40 left-1/3 w-2 h-2 bg-primary rounded-full will-change-transform" 
        animate={{ 
          y: [0, 50, 0],
          opacity: [0.2, 0.8, 0.2],
          x: [0, 30, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 1.5, repeatType: "loop" }}
      />
      <motion.div className="absolute top-1/2 right-20 w-2.5 h-2.5 bg-cosmic-magenta rounded-full will-change-transform" 
        animate={{ 
          x: [0, 40, 0],
          y: [0, -40, 0],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{ duration: 7, repeat: Infinity, delay: 2, repeatType: "loop" }}
      />

      {/* Floating 3D Geometric Cubes with scroll parallax */}
      <ScrollParallax3D offset={36} className="hidden lg:block absolute top-24 left-12">
        <FloatingCube3D size={58} duration={21} color="cyan" className="opacity-75" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-32} className="hidden lg:block absolute bottom-28 right-12">
        <FloatingCube3D size={48} duration={18} color="purple" className="opacity-75" />
      </ScrollParallax3D>

      <div className="container mx-auto px-6 relative z-10">
        {/* Enhanced Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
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
              transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
              className="text-lg will-change-transform"
            >
              🚀
            </motion.span>
            <span className="text-sm font-semibold bg-gradient-to-r from-cosmic-cyan to-primary bg-clip-text text-transparent">
              SHOWCASE & PORTFOLIO
            </span>
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
              className="w-2 h-2 rounded-full bg-cosmic-cyan will-change-transform"
            />
          </motion.div>

          {/* Main Heading */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-6 flex-wrap"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              animate={{ rotate: 360, y: [0, -12, 0] }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear", repeatType: "loop" },
                y: { duration: 3, repeat: Infinity, repeatType: "loop" }
              }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cosmic-cyan to-primary flex items-center justify-center shadow-2xl shadow-cosmic-cyan/50 will-change-transform"
            >
              <Code2 className="w-6 h-6 text-white" />
            </motion.div>

            <h2 className="text-6xl md:text-8xl font-display font-black bg-gradient-to-r from-white via-cosmic-cyan via-primary to-cosmic-magenta bg-size-200 bg-clip-text text-transparent animate-gradient">
              Featured Projects
            </h2>

            <motion.div
              animate={{ rotate: -360, y: [0, -12, 0] }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear", repeatType: "loop" },
                y: { duration: 3, repeat: Infinity, repeatType: "loop" }
              }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-cosmic-magenta flex items-center justify-center shadow-2xl shadow-primary/50 will-change-transform"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            A collection of my recent projects that showcase my expertise in building modern, responsive, and interactive web applications with cutting-edge technologies.
          </motion.p>

          {/* Decorative Line */}
          <motion.div 
            className="h-1 bg-gradient-to-r from-transparent via-cosmic-cyan to-transparent rounded-full mt-8 max-w-xs mx-auto"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          />

          {/* Stats Section */}
          <motion.div
            className="grid grid-cols-3 gap-3 md:gap-6 mt-10 md:mt-14 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cosmic-cyan/30 transition-all duration-300">
              <div className="text-3xl font-black text-cosmic-cyan mb-1">{projects.length}</div>
              <div className="text-xs font-bold text-white/70">Projects</div>
            </div>
            
            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300">
              <div className="text-3xl font-black text-primary mb-1">50+</div>
              <div className="text-xs font-bold text-white/70">Technologies</div>
            </div>
            
            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cosmic-magenta/30 transition-all duration-300">
              <div className="text-3xl font-black text-cosmic-magenta mb-1">5★</div>
              <div className="text-xs font-bold text-white/70">Quality</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Dynamic Search & Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mb-12 space-y-5"
        >
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, tech, or category..."
              aria-label="Search projects"
              className="w-full pl-11 pr-10 py-3 rounded-xl glass text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-cosmic-cyan/50 focus:shadow-[0_0_24px_rgba(34,211,238,0.16)] transition-smooth"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors duration-300 ${
                    isSelected
                      ? "text-white"
                      : "glass text-muted-foreground hover:text-white border-white/10"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-cyan to-primary shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Optimized Grid Layout */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <ProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16 mb-16 glass rounded-2xl max-w-lg mx-auto">
            <p className="text-white/80 font-medium mb-3">No projects match "{searchQuery}"</p>
            <Button
              variant="glass"
              size="sm"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-20"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Want to collaborate or see more?
          </h3>
          <p className="text-white/70 mb-8 text-base md:text-lg max-w-2xl mx-auto">
            Check out all my projects on GitHub and let's build something amazing together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
            <a
              href="https://github.com/Shashankesi"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-cosmic-cyan to-primary text-white font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-cosmic-cyan/40 transition-all duration-300"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </a>
            
            <a
              href="mailto:shashankesi224@gmail.com"
              className="px-8 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 hover:border-white/40 transition-all duration-300 flex items-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
