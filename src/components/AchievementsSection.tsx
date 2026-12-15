import { AnimatePresence, motion, useInView } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import {
  Trophy,
  Zap,
  Gamepad2,
  Star,
  Flame,
  ExternalLink,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import {
  FloatingCube3D,
  OrbitalAtom3D,
  ScrollParallax3D,
  Tilt3DCard,
} from "./Cosmic3D";

interface Achievement {
  icon: React.ElementType;
  category: string;
  filterKey: string;
  title: string;
  description: string;
  details: string[];
  accentColor: string;
  impact?: string;
  link?: { url: string; label: string };
  stats?: { label: string; value: string | number }[];
}

const achievements: Achievement[] = [
  {
    icon: Trophy,
    category: "Hackathons & Innovation",
    filterKey: "Hackathons",
    title: "Techathon 4.0 & Innovation",
    description: "Selected for innovative problem-solving and technical contribution",
    details: [
      "Selected for Techathon 4.0 - innovative problem-solving competition",
      "Participated in multiple Techathons collaborating in teams to build real-world solutions",
      "Winner/Top Performer under Civic Green Net - sustainability-focused tech solutions",
      "Contributed to Bhasha Bandhu - multilingual & inclusive technology platforms",
    ],
    accentColor: "from-amber-400 to-orange-500",
    impact: "Developed 3+ innovative solutions for real-world problems",
    stats: [
      { label: "Hackathons", value: "4+" },
      { label: "Innovations", value: "3+" },
    ],
  },
  {
    icon: Zap,
    category: "Competitive Programming",
    filterKey: "Coding",
    title: "DSA & Problem Solving",
    description: "Mastering data structures and algorithms through consistent practice",
    details: [
      "Solved 200+ Data Structures & Algorithms problems on LeetCode",
      "Regular practice to strengthen logical thinking and optimization skills",
      "Improved coding efficiency and algorithmic approach",
      "Competed in multiple coding contests and challenges",
    ],
    accentColor: "from-cosmic-cyan to-blue-500",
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
    filterKey: "Esports",
    title: "Gaming & Tournaments",
    description: "Participated actively in esports with impressive competitive results",
    details: [
      "Qualified for Final LAN rounds 5 times across multiple tournaments",
      "Secured Top 4 positions in 4 Esports events",
      "Demonstrated exceptional teamwork and strategic thinking",
      "Performed under pressure in high-stakes competitive environments",
    ],
    accentColor: "from-purple-500 to-pink-500",
    impact: "Built elite esports team with strong competitive record",
    stats: [
      { label: "LAN Finals", value: "5x" },
      { label: "Top 4 Finishes", value: "4x" },
    ],
  },
  {
    icon: Star,
    category: "Additional Highlights",
    filterKey: "Excellence",
    title: "Holistic Excellence",
    description: "Balancing academics, development, and competitive activities",
    details: [
      "Successfully balanced academics, development work, and competitive activities",
      "Continuous learner with interests in emerging technologies and UI/UX",
      "Proven team player in technical and competitive environments",
      "Strong leadership and collaboration skills demonstrated across domains",
    ],
    accentColor: "from-emerald-400 to-teal-500",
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
  isExpanded,
  onToggle,
  isInView,
}: {
  achievement: Achievement;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  isInView: boolean;
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Tilt3DCard maxTilt={6} glareOpacity={0.13} className="rounded-3xl">
        <div
          onClick={onToggle}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#070512]/90 backdrop-blur-xl transition-smooth group-hover:border-cosmic-cyan/40 group-hover:shadow-[0_24px_60px_-15px_rgba(34,211,238,0.22)] cursor-pointer h-full flex flex-col"
        >
          {/* Top gradient accent bar */}
          <div className={`h-[2.5px] w-full bg-gradient-to-r ${achievement.accentColor} opacity-85`} />

          {/* Subtle internal radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 group-hover:opacity-45 transition-opacity duration-500"
            style={{
              background: "radial-gradient(circle, hsl(190 95% 50% / 0.22), transparent 70%)",
            }}
          />

          <div className="relative z-10 p-7 md:p-9 h-full flex flex-col">
            {/* Header with Icon */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <motion.div
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${achievement.accentColor} flex items-center justify-center flex-shrink-0 text-white shadow-lg border border-white/25`}
                  style={{ transform: "translateZ(20px)" }}
                  whileHover={{ scale: 1.1, rotate: 8 }}
                >
                  <achievement.icon className="w-7 h-7" />
                </motion.div>

                <div className="flex-1 pt-0.5 min-w-0">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider mb-1.5 bg-gradient-to-r ${achievement.accentColor} bg-clip-text text-transparent`}
                  >
                    {achievement.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-white group-hover:text-cosmic-cyan transition-colors leading-tight">
                    {achievement.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                aria-label={isExpanded ? "Collapse details" : "Expand details"}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle();
                }}
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cosmic-cyan/20 flex items-center justify-center transition-colors border border-white/15 flex-shrink-0"
              >
                <ChevronDown
                  className={`w-4 h-4 text-white/80 transition-transform duration-300 ${
                    isExpanded ? "rotate-180 text-cosmic-cyan" : ""
                  }`}
                />
              </button>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-sm md:text-base mb-5 leading-relaxed">
              {achievement.description}
            </p>

            {/* Stats Display */}
            {achievement.stats && achievement.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-3 mb-5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                {achievement.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className={`text-2xl font-display font-black bg-gradient-to-r ${achievement.accentColor} bg-clip-text text-transparent`}
                    >
                      {stat.value}
                    </div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Impact Badge */}
            {achievement.impact && (
              <div className="mb-5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-cosmic-cyan flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-cosmic-cyan mb-0.5">
                    Impact
                  </p>
                  <p className="text-xs md:text-sm text-white/80">{achievement.impact}</p>
                </div>
              </div>
            )}

            {/* Expandable Details */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="space-y-2.5 mb-5 pt-4 border-t border-white/10">
                    {achievement.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-start gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r ${achievement.accentColor}`}
                        />
                        <span className="text-sm text-white/80 leading-relaxed">{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex-1" />

            {/* Action / Link */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs font-semibold text-cosmic-cyan/90">
                {isExpanded ? "Click to collapse" : "Click to inspect details"}
              </span>

              {achievement.link && (
                <a
                  href={achievement.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r ${achievement.accentColor} text-white hover:shadow-lg transition-all duration-300`}
                >
                  <span>{achievement.link.label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </motion.div>
  );
};

export default function AchievementsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [expandedTitles, setExpandedTitles] = useState<string[]>([
    "Techathon 4.0 & Innovation",
  ]);

  const filters = ["All", "Hackathons", "Coding", "Esports", "Excellence"];

  const filteredAchievements = useMemo(
    () =>
      selectedFilter === "All"
        ? achievements
        : achievements.filter((a) => a.filterKey === selectedFilter),
    [selectedFilter]
  );

  const toggleCard = (title: string) => {
    setExpandedTitles((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const allExpanded = expandedTitles.length === achievements.length;

  const stats = [
    { icon: Trophy, label: "Hackathons", value: "4+", color: "from-amber-400 to-orange-500" },
    { icon: Zap, label: "DSA Mastery", value: "200+", color: "from-cosmic-cyan to-blue-500" },
    { icon: Gamepad2, label: "LAN Qualifications", value: "5x", color: "from-purple-500 to-pink-500" },
    { icon: Flame, label: "Excellence Score", value: "100%", color: "from-emerald-400 to-teal-500" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full px-4 md:px-8 py-24 md:py-32 overflow-hidden"
      id="achievements"
    >
      {/* Smooth GPU-composited radial glow orbs */}
      <motion.div
        className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full will-change-transform transform-gpu"
        style={{
          background:
            "radial-gradient(circle, hsl(190 95% 50% / 0.14) 0%, hsl(270 91% 65% / 0.06) 45%, transparent 70%)",
        }}
        animate={{ y: [0, 45, 0], x: [0, -25, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -right-40 w-[420px] h-[420px] rounded-full will-change-transform transform-gpu"
        style={{
          background:
            "radial-gradient(circle, hsl(270 91% 60% / 0.12) 0%, hsl(190 95% 50% / 0.05) 45%, transparent 70%)",
        }}
        animate={{ y: [0, -45, 0], x: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />

      {/* Scroll-parallax 3D objects */}
      <ScrollParallax3D offset={36} className="hidden lg:block absolute top-24 right-14">
        <FloatingCube3D size={54} duration={21} color="purple" className="opacity-75" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-30} className="hidden lg:block absolute bottom-24 left-12">
        <OrbitalAtom3D size={88} duration={15} className="opacity-70" />
      </ScrollParallax3D>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cosmic-cyan/35 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-cosmic-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-cosmic-cyan to-primary bg-clip-text text-transparent">
              Extra-Curricular Achievements
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black mb-5 leading-tight">
            <span className="text-white">Achievements &amp; </span>
            <span className="text-gradient-cosmic animate-gradient">Excellence</span>
          </h2>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Demonstrating expertise across hackathons, competitive programming, esports, and holistic excellence across domains.
          </p>
        </motion.div>

        {/* Interactive Filter & Expand Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto mb-10 glass-strong rounded-2xl p-2.5 border border-white/10">
          <div className="flex flex-wrap justify-center gap-1.5">
            {filters.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors duration-300 ${
                    isSelected ? "text-white" : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="achievementsFilterPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cosmic-cyan/80 to-primary/80 shadow-[0_0_18px_rgba(34,211,238,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setExpandedTitles(
                allExpanded ? [] : achievements.map((a) => a.title)
              )
            }
            className="px-3.5 py-2 rounded-xl text-xs font-semibold glass border border-cosmic-cyan/30 text-cosmic-cyan hover:bg-cosmic-cyan/10 transition-smooth whitespace-nowrap"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>

        {/* Achievement Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
          <AnimatePresence mode="popLayout">
            {filteredAchievements.map((achievement, index) => (
              <AchievementCard
                key={achievement.title}
                achievement={achievement}
                index={index}
                isExpanded={expandedTitles.includes(achievement.title)}
                onToggle={() => toggleCard(achievement.title)}
                isInView={isInView}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dark Obsidian 3D Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-14">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="group h-full">
                <Tilt3DCard maxTilt={9} glareOpacity={0.14} className="rounded-2xl">
                  <div className="relative h-full overflow-hidden rounded-2xl bg-[#070512]/90 p-6 border border-white/10 group-hover:border-cosmic-cyan/45 transition-smooth flex flex-col">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4 shadow-lg`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div
                      className={`text-2xl md:text-3xl font-display font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                    >
                      {stat.value}
                    </div>
                    <p className="text-xs md:text-sm font-medium text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                </Tilt3DCard>
              </div>
            );
          })}
        </div>

        {/* Key Insight Section */}
        <div className="group">
          <Tilt3DCard maxTilt={3} glareOpacity={0.07} className="rounded-3xl">
            <motion.div
              className="relative rounded-3xl overflow-hidden bg-[#070512]/90 border border-cosmic-cyan/30 backdrop-blur-xl p-8 md:p-11 group-hover:border-cosmic-cyan/55 transition-smooth"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="relative z-10 flex items-start gap-4">
                <motion.div
                  className="flex-shrink-0 pt-1"
                  animate={{ rotate: [0, 8, -6, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Star className="w-8 h-8 text-cosmic-cyan" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-3 text-white">
                    A Well-Rounded Developer
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    Excellence isn't confined to a single domain. Through hackathons, competitive programming, esports, and continuous learning, I've developed a versatile skillset that bridges technical depth with strategic thinking, teamwork, and creative problem-solving.
                  </p>

                  <div className="h-px bg-gradient-to-r from-cosmic-cyan/40 via-primary/40 to-transparent my-6" />

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "Domains", value: "4+" },
                      { label: "Challenges", value: "50+" },
                      { label: "Team Projects", value: "15+" },
                      { label: "Growth Rate", value: "Continuous" },
                    ].map((metric) => (
                      <div key={metric.label}>
                        <p className="text-sm font-bold text-cosmic-cyan">{metric.value}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
