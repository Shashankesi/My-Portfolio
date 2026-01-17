import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Trophy, Zap, Gamepad2, Star, Target, Users, Award, Flame, ExternalLink, ChevronDown, Sparkles } from "lucide-react";

interface Achievement {
  icon: React.ElementType;
  category: string;
  title: string;
  description: string;
  details: string[];
  accentColor: string;
  bgGradient: string;
  link?: { url: string; label: string };
  stats?: { label: string; value: string | number }[];
  impact?: string;
}

const achievements: Achievement[] = [
  {
    icon: Trophy,
    category: "Hackathons & Innovation",
    title: "Techathon 4.0 & Innovation",
    description: "Selected for innovative problem-solving and technical contribution",
    details: [
      "Selected for Techathon 4.0 - innovative problem-solving competition",
      "Participated in multiple Techathons collaborating in teams to build real-world solutions",
      "Winner/Top Performer under Civic Green Net - sustainability-focused tech solutions",
      "Contributed to Bhasha Bandhu - multilingual & inclusive technology platforms",
    ],
    accentColor: "from-amber-500 to-orange-500",
    bgGradient: "from-amber-500/10 via-orange-500/10 to-red-500/10",
    impact: "Developed 3+ innovative solutions for real-world problems",
    stats: [
      { label: "Hackathons", value: "4+" },
      { label: "Innovations", value: "3+" },
    ],
  },
  {
    icon: Zap,
    category: "Competitive Programming",
    title: "DSA & Problem Solving",
    description: "Mastering data structures and algorithms through consistent practice",
    details: [
      "Solved 200+ Data Structures & Algorithms problems on LeetCode",
      "Regular practice to strengthen logical thinking and optimization skills",
      "Improved coding efficiency and algorithmic approach",
      "Competed in multiple coding contests and challenges",
    ],
    accentColor: "from-cyan-500 to-blue-500",
    bgGradient: "from-cyan-500/10 via-blue-500/10 to-indigo-500/10",
    link: { url: "https://leetcode.com/u/shashankesi/", label: "View LeetCode Profile" },
    impact: "Mastered advanced DSA concepts and optimization techniques",
    stats: [
      { label: "Problems Solved", value: "200+" },
      { label: "Success Rate", value: "85%+" },
    ],
  },
  {
    icon: Gamepad2,
    category: "Esports & Competitive Gaming",
    title: "Gaming & Tournaments",
    description: "Participated actively in esports with impressive competitive results",
    details: [
      "Qualified for Final LAN rounds 5 times across multiple tournaments",
      "Secured Top 4 positions in 4 Esports events",
      "Demonstrated exceptional teamwork and strategic thinking",
      "Performed under pressure in high-stakes competitive environments",
    ],
    accentColor: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-500/10 via-pink-500/10 to-rose-500/10",
    impact: "Built elite esports team with strong competitive record",
    stats: [
      { label: "LAN Finals", value: "5x" },
      { label: "Top 4 Finishes", value: "4x" },
    ],
  },
  {
    icon: Star,
    category: "Additional Highlights",
    title: "Holistic Excellence",
    description: "Balancing academics, development, and competitive activities",
    details: [
      "Successfully balanced academics, development work, and competitive activities",
      "Continuous learner with interests in emerging technologies and UI/UX",
      "Proven team player in technical and competitive environments",
      "Strong leadership and collaboration skills demonstrated across domains",
    ],
    accentColor: "from-emerald-500 to-teal-500",
    bgGradient: "from-emerald-500/10 via-teal-500/10 to-cyan-500/10",
    impact: "Demonstrated versatility and excellence across multiple domains",
    stats: [
      { label: "Domains", value: "4+" },
      { label: "Skills", value: "20+" },
    ],
  },
];

const AchievementCard = ({
  achievement,
  index,
}: {
  achievement: Achievement;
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
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["3deg", "-3deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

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
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group h-full"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        transition={{ duration: 0.2 }}
        className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${achievement.bgGradient}
        backdrop-blur-xl transition-all duration-500 hover:border-white/30 hover:shadow-2xl hover:shadow-cosmic-cyan/20
        cursor-pointer h-full group`}
      >
        {/* Animated background orbs */}
        <motion.div
          className={`absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br ${achievement.accentColor} 
          opacity-5 rounded-full blur-3xl`}
          animate={{ y: [0, 40, 0], x: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        {/* Glassmorphism shine effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, transparent 30%, hsl(var(--primary) / 0.1) 50%, transparent 70%)`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 p-8 md:p-10 h-full flex flex-col">
          {/* Header with Icon */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-start gap-4 flex-1">
              {/* Animated Icon */}
              <motion.div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.accentColor}
                flex items-center justify-center flex-shrink-0 text-white shadow-lg border border-white/20`}
                whileHover={{ scale: 1.15, rotate: 10 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <achievement.icon className="w-7 h-7" />
              </motion.div>

              {/* Category and Title */}
              <div className="flex-1 pt-1 min-w-0">
                <p className={`text-xs font-bold uppercase tracking-wider mb-2 bg-gradient-to-r 
                  ${achievement.accentColor} bg-clip-text text-transparent`}>
                  {achievement.category}
                </p>
                <motion.h3 
                  className="text-2xl md:text-3xl font-display font-bold group-hover:text-cosmic-cyan transition-colors leading-tight"
                  whileHover={{ x: 5 }}
                >
                  {achievement.title}
                </motion.h3>
              </div>
            </div>

            {/* Expand Button */}
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all border border-white/20 flex-shrink-0`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </motion.button>
          </div>

          {/* Description */}
          <motion.p 
            className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            {achievement.description}
          </motion.p>

          {/* Stats Display */}
          {achievement.stats && achievement.stats.length > 0 && (
            <motion.div
              className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-xl bg-white/5 border border-white/10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              {achievement.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`text-2xl font-bold bg-gradient-to-r ${achievement.accentColor} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Impact Badge */}
          {achievement.impact && (
            <motion.div
              className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 group/impact"
              whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            >
              <Sparkles className="w-5 h-5 text-cosmic-cyan flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-cosmic-cyan mb-1">Impact</p>
                <p className="text-sm text-foreground/80">{achievement.impact}</p>
              </div>
            </motion.div>
          )}

          {/* Expandable Details */}
          <motion.div
            animate={{ height: isExpanded ? "auto" : 0 }}
            initial={false}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 mb-6 pt-4 border-t border-white/10">
              {achievement.details.map((detail, detailIndex) => (
                <motion.div
                  key={detailIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isExpanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: detailIndex * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <motion.div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r ${achievement.accentColor}`}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: detailIndex * 0.3,
                    }}
                  />
                  <span className="text-sm text-foreground/80 leading-relaxed">
                    {detail}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Spacer to push button to bottom */}
          <div className="flex-1" />

          {/* Link Button */}
          {achievement.link && (
            <motion.a
              href={achievement.link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold
              bg-gradient-to-r ${achievement.accentColor} text-white hover:shadow-lg
              transition-all duration-300 group/link shadow-lg`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              {achievement.link.label}
              <ExternalLink className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
            </motion.a>
          )}

          {/* Corner accent */}
          <div
            className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl ${achievement.accentColor}
            opacity-5 blur-3xl -z-0 group-hover:opacity-10 transition-opacity duration-500`}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function AchievementsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Enhanced stats
  const stats = [
    {
      icon: Trophy,
      label: "Hackathons",
      value: "4+",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: Zap,
      label: "DSA Mastery",
      value: "200+",
      color: "from-cyan-500 to-blue-500",
    },
    {
      icon: Gamepad2,
      label: "LAN Qualifications",
      value: "5x",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Flame,
      label: "Excellence Score",
      value: "100%",
      color: "from-red-500 to-rose-500",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full px-4 md:px-8 py-16 md:py-24 overflow-hidden"
      id="achievements"
    >
      {/* Animated background orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-cosmic-cyan/20 to-purple-500/20 rounded-full blur-3xl opacity-30"
        animate={{ y: [0, 60, 0], x: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-cosmic-magenta/20 to-cosmic-cyan/20 rounded-full blur-3xl opacity-20"
        animate={{ y: [0, -60, 0], x: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, delay: 2 }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cosmic-cyan/10 via-transparent to-cosmic-magenta/10 rounded-full blur-3xl opacity-20"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          {/* Decorative badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cosmic-cyan/20 to-cosmic-magenta/20 border border-cosmic-cyan/40 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-cosmic-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cosmic-cyan to-cosmic-magenta bg-clip-text text-transparent">
              Extra-Curricular Achievements
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-display font-black mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-white">Achievements & </span>
            <motion.span
              className="bg-gradient-to-r from-cosmic-cyan via-cosmic-magenta to-cosmic-cyan bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Excellence
            </motion.span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Demonstrating expertise across hackathons, competitive programming, esports, and balanced excellence in multiple domains
          </motion.p>
        </motion.div>

        {/* Achievement Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} achievement={achievement} index={index} />
          ))}
        </motion.div>

        {/* Enhanced Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${stat.color} p-6 
                border border-white/20 backdrop-blur-xl group cursor-default`}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{
                    background: "radial-gradient(circle, white 0%, transparent 100%)",
                  }}
                />

                <div className="relative z-10 flex flex-col items-start h-full">
                  {/* Icon */}
                  <motion.div
                    className="mb-4 p-3 rounded-xl bg-white/10 border border-white/20"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>

                  {/* Value and Label */}
                  <div className="mt-auto">
                    <motion.div
                      className="text-2xl md:text-3xl font-display font-black text-white"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 10,
                        delay: 0.5 + index * 0.1,
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <p className="text-xs md:text-sm font-semibold text-white/80 mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-2xl -z-0 opacity-50" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Key Insight Section */}
        <motion.div
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cosmic-cyan/10 via-cosmic-magenta/10 to-cosmic-cyan/10
          border border-cosmic-cyan/30 backdrop-blur-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{
            borderColor: "rgb(0, 255, 255)",
            boxShadow: "0 20px 50px rgba(0, 255, 255, 0.15)",
          }}
        >
          {/* Animated background orbs */}
          <motion.div
            className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-cosmic-cyan/20 to-cosmic-magenta/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="relative z-10 flex items-start gap-4">
            <motion.div
              className="flex-shrink-0 pt-1"
              animate={{ rotate: [0, 10, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Star className="w-8 h-8 text-cosmic-cyan drop-shadow-lg" />
            </motion.div>
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 text-white">
                A Well-Rounded Developer
              </h3>
              <p className="text-base text-foreground/80 leading-relaxed">
                Excellence isn't confined to a single domain. Through hackathons, competitive programming, esports, and continuous learning, I've developed a versatile skillset that bridges technical depth with strategic thinking, teamwork, and creative problem-solving. This diverse experience enables me to approach challenges from multiple angles and adapt quickly to new domains.
              </p>

              {/* Divider */}
              <motion.div
                className="h-px bg-gradient-to-r from-cosmic-cyan/50 to-cosmic-magenta/50 my-6"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 1, delay: 0.8 }}
              />

              {/* Key metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Domains", value: "4+" },
                  { label: "Challenges", value: "50+" },
                  { label: "Team Projects", value: "15+" },
                  { label: "Growth Rate", value: "Continuous" },
                ].map((metric, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 + idx * 0.1 }}
                  >
                    <p className="text-sm font-bold text-cosmic-cyan">
                      {metric.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
