import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import avatarImage from "@/assets/avatar.png";

const traits = [
  "Problem Solver",
  "Team Player",
  "Quick Learner",
  "Detail Oriented",
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Animated background glow */}
      <motion.div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cosmic-radial opacity-30"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Additional cosmic glow on right */}
      <motion.div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent 70%)',
        }}
        animate={{ 
          x: [0, 30, 0],
          y: [0, -30, 0],
          scale: [1, 1.15, 1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            {/* Orbital rings */}
            <div className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px]">
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Middle ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-cosmic-cyan/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Inner ring */}
              <motion.div
                className="absolute inset-16 rounded-full border border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Glowing orbs on rings */}
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-purple"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center 225px" }}
              />
              <motion.div
                className="absolute top-8 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cosmic-cyan glow-cyan"
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center 192px" }}
              />

              {/* Center avatar with enhanced glow */}
              <motion.div
                className="absolute inset-24 rounded-full overflow-hidden glass-strong glow-soft border border-primary/20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src={avatarImage}
                  alt="Shashank Kumar"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Planet/moon accent */}
              <motion.div
                className="absolute -right-4 top-1/4 w-16 h-16 rounded-full bg-gradient-to-br from-primary/40 to-cosmic-cyan/40 blur-sm"
                animate={{ y: [0, 10, 0], opacity: [0.6, 0.8, 0.6], scale: [1, 1.15, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Floating accent particles */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`accent-${i}`}
                  className="absolute w-1.5 h-1.5 rounded-full bg-cosmic-cyan/60"
                  style={{
                    left: `${20 + i * 30}%`,
                    top: `${10 + i * 20}%`
                  }}
                  animate={{
                    y: [0, -20 - i * 10, 0],
                    x: [0, Math.random() * 20 - 10, 0],
                    opacity: [0, 0.8, 0]
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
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
              {["I'm a passionate Computer Science Engineer from Chandigarh University, driven by the art of creating digital experiences that matter.", 
                "My journey revolves around crafting clean, intuitive UIs and building scalable systems that solve real-world problems.",
                "I'm deeply fascinated by open-source development, AI-powered platforms, and the ever-evolving landscape of modern web technologies."
              ].map((text, idx) => (
                <motion.p 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Trait tags */}
            <div className="flex flex-wrap gap-3">
              {traits.map((trait, index) => (
                <motion.span
                  key={trait}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="glass px-4 py-2 rounded-full text-sm text-primary border border-primary/20 hover:glow-purple hover:border-primary/50 hover:scale-105 transition-all cursor-default"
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
