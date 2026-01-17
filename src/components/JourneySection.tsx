import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { GraduationCap, School, Code, Rocket, Target, Briefcase, Users, ChevronDown, Sparkles } from "lucide-react";

interface JourneyItem {
  icon: React.ElementType;
  period: string;
  title: string;
  institution: string;
  phase: string;
  highlights: string[];
  quote: string;
  color: string;
}

const journeyItems: JourneyItem[] = [
  {
    icon: School,
    period: "Secondary Education (10th)",
    title: "Foundation Phase",
    institution: "The Mahabodhi Tree, Matihani – Bodh Gaya",
    phase: "🏫",
    highlights: [
      "Built strong fundamentals in mathematics and logical thinking",
      "Developed discipline, consistency, and curiosity",
      "First exposure to computers and structured problem-solving",
    ],
    quote: "This phase laid the foundation of my mindset and learning discipline.",
    color: "primary",
  },
  {
    icon: School,
    period: "Higher Secondary (12th)",
    title: "Exploration Phase",
    institution: "B. L. Indo Anglian Public School, Aurangabad, Bihar",
    phase: "🏫",
    highlights: [
      "Chose a Computer Science–oriented path",
      "Learned basic programming concepts and core fundamentals",
      "Started understanding how software solves real-world problems",
    ],
    quote: "This is where my interest in technology turned into a clear direction.",
    color: "cosmic-blue",
  },
  {
    icon: GraduationCap,
    period: "B.E. Computer Science (2023 – 2027)",
    title: "Growth & Creation Phase",
    institution: "Chandigarh University",
    phase: "🎓",
    highlights: [
      "Studying core Computer Science subjects",
      "Building real-world projects alongside academics",
      "Exploring Full Stack MERN, UI/UX, and AI-powered apps",
      "Focused on clean code and scalable systems",
    ],
    quote: "I don't just learn concepts — I apply them by building.",
    color: "cosmic-cyan",
  },
  {
    icon: Code,
    period: "Present",
    title: "Builder Mindset",
    institution: "Active Development",
    phase: "💻",
    highlights: [
      "Developing full-stack applications with real deployments",
      "Integrating AI features into web platforms",
      "Improving performance, scalability, and design quality",
      "Learning continuously through hands-on projects",
    ],
    quote: "Every project is a step toward mastery.",
    color: "primary",
  },
  {
    icon: Rocket,
    period: "Future Vision",
    title: "Impact Phase",
    institution: "The Journey Continues",
    phase: "🚀",
    highlights: [
      "Become a highly skilled software engineer",
      "Build scalable, intelligent platforms that help people",
      "Work deeply with AI + system design",
      "Contribute to open-source and impactful digital products",
    ],
    quote: "My goal is not just to write code, but to create solutions that matter.",
    color: "cosmic-cyan",
  },
];

export const JourneySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="journey" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Animated background orbs */}
      <motion.div
        className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-br from-cosmic-cyan/20 to-primary/20 rounded-full blur-[150px]"
        animate={{ y: [0, 60, 0], x: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-cosmic-magenta/20 to-cosmic-cyan/20 rounded-full blur-[150px]"
        animate={{ y: [0, -60, 0], x: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, delay: 2 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cosmic-cyan/20 to-cosmic-magenta/20 border border-cosmic-cyan/40 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-4 h-4 text-cosmic-cyan animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cosmic-cyan to-cosmic-magenta bg-clip-text text-transparent">
              Growth Timeline
            </span>
          </motion.div>

          <h2 className="text-sm uppercase tracking-[0.2em] text-primary mb-4 flex items-center justify-center gap-2">
            <span>🧭</span> From Roots to Real-World Building
          </h2>
          <h3 className="text-5xl md:text-6xl font-display font-black mb-6">
            My <span className="bg-gradient-to-r from-cosmic-cyan via-cosmic-magenta to-cosmic-cyan bg-clip-text text-transparent">Journey</span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive journey through education, learning, and building—from foundation to mastery
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cosmic-cyan via-cosmic-magenta to-primary/30 origin-top"
          />

          {journeyItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 
                  ? 'md:flex-row md:text-right' 
                  : 'md:flex-row-reverse md:text-left'
              } flex-row text-left`}
            >
              {/* Content card */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} pl-16 md:pl-0`}>
                <motion.div
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/5 to-white/10 border border-white/20 backdrop-blur-xl group hover:border-white/40 transition-all duration-500 cursor-default"
                  whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(0,255,255,0.1)" }}
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                >
                  {/* Animated background shine */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(135deg, transparent 30%, hsl(var(--primary) / 0.1) 50%, transparent 70%)`,
                    }}
                  />

                  {/* Content padding */}
                  <div className="relative z-10 p-8">
                    {/* Phase & Period */}
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} justify-start flex-wrap`}>
                      <span className="text-3xl">{item.phase}</span>
                      <motion.span
                        className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-cosmic-cyan/30 to-cosmic-magenta/30 border border-cosmic-cyan/50 text-sm font-bold text-cosmic-cyan"
                        whileHover={{ scale: 1.05 }}
                      >
                        {item.period}
                      </motion.span>
                    </div>

                    {/* Title */}
                    <h4 className="text-2xl font-display font-bold mb-2 group-hover:text-cosmic-cyan transition-all">
                      {item.title}
                    </h4>

                    {/* Institution */}
                    <p className="text-muted-foreground text-sm mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-cosmic-cyan" />
                      {item.institution}
                    </p>

                    {/* Highlights - Always visible, expandable for more details */}
                    <div className={`space-y-3 mb-6 text-sm text-foreground/85 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-left`}>
                      {item.highlights.map((highlight, hIndex) => (
                        <motion.div
                          key={hIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + index * 0.15 + hIndex * 0.08 }}
                          className="flex items-start gap-3"
                          style={{ 
                            justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                            flexDirection: index % 2 === 0 ? 'row-reverse' : 'row'
                          }}
                        >
                          <motion.span
                            className="w-2 h-2 rounded-full bg-gradient-to-r from-cosmic-cyan to-cosmic-magenta mt-2 flex-shrink-0"
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: hIndex * 0.2,
                            }}
                          />
                          <span>{highlight}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Expandable Quote Section */}
                    <motion.div
                      animate={{ height: expandedIndex === index ? "auto" : 0 }}
                      initial={false}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        className="pt-4 border-t border-white/10"
                        initial={{ opacity: 0 }}
                        animate={expandedIndex === index ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <p className="text-sm italic text-cosmic-cyan font-medium">
                          💭 "{item.quote}"
                        </p>
                      </motion.div>
                    </motion.div>

                    {/* Expand button */}
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedIndex(expandedIndex === index ? null : index);
                      }}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-cosmic-cyan hover:text-cosmic-magenta transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {expandedIndex === index ? "View Less" : "View Insight"}
                      <motion.div
                        animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </motion.button>
                  </div>

                  {/* Corner accent */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cosmic-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                  />
                </motion.div>
              </div>

              {/* Timeline node */}
              <motion.div
                className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-full glass-strong flex items-center justify-center border-2 border-cosmic-cyan/70 bg-gradient-to-br from-cosmic-cyan/20 to-cosmic-magenta/20 shadow-lg shadow-cosmic-cyan/50"
                  whileHover={{ scale: 1.15, boxShadow: "0 0 30px rgba(0, 255, 255, 0.6)" }}
                >
                  <item.icon className="w-6 h-6 text-cosmic-cyan" />
                </motion.div>
                {/* Pulse animation */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-cosmic-cyan/30"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
              </motion.div>

              {/* Empty space for layout */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>

        {/* Journey Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {[
            { label: "Learning Phases", value: "5+" },
            { label: "Years Active", value: "10+" },
            { label: "Skills Acquired", value: "20+" },
            { label: "Projects Built", value: "30+" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cosmic-cyan/10 to-cosmic-magenta/10 border border-cosmic-cyan/30 p-6 text-center group hover:border-cosmic-cyan/60 transition-all"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0, 255, 255, 0.2)",
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                style={{
                  background: "radial-gradient(circle, #00ffff 0%, transparent 100%)",
                }}
              />
              <div className="relative z-10">
                <motion.div
                  className="text-3xl font-display font-black text-cosmic-cyan mb-2"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.9 + idx * 0.1,
                  }}
                >
                  {stat.value}
                </motion.div>
                <p className="text-xs md:text-sm font-semibold text-foreground/80">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default JourneySection;
