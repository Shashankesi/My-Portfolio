import { motion } from "framer-motion";
import { ArrowDown, Download, Folder } from "lucide-react";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
import resumePDF from "@/Resume.pdf";

export const HeroSection = () => {
  const { toast } = useToast();

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResumeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const link = document.createElement("a");
    link.href = resumePDF;
    link.download = "Shashank_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Resume Downloaded! 📄",
      description: "Your resume has been downloaded successfully.",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-background via-background/95 to-background">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0">
        {/* Realistic Moon with detailed surface */}
        <motion.div
          className="absolute top-20 right-20 w-64 h-64 rounded-full overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 35% 25%, rgba(230, 235, 240, 1), rgba(200, 210, 220, 0.95) 15%, rgba(150, 160, 170, 0.8) 35%, rgba(100, 110, 120, 0.6) 60%, rgba(80, 85, 95, 0.4) 85%, transparent 100%)',
            boxShadow: 'inset -30px -30px 60px rgba(0, 10, 30, 0.6), inset 20px 20px 40px rgba(255, 255, 255, 0.2), 0 0 80px rgba(79, 172, 254, 0.4)',
          }}
          animate={{ 
            y: [0, 25, 0],
            rotate: [0, 3, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Large impact craters with depth */}
          <div className="absolute rounded-full" style={{
            top: '20%', left: '20%', width: '60px', height: '60px',
            background: 'radial-gradient(circle at 40% 40%, rgba(140, 150, 165, 0.5), rgba(80, 90, 110, 0.8) 40%, rgba(40, 50, 80, 0.9) 100%)',
            boxShadow: 'inset -8px -8px 16px rgba(0, 0, 0, 0.7), inset 4px 4px 8px rgba(255, 255, 255, 0.1)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '55%', left: '45%', width: '45px', height: '45px',
            background: 'radial-gradient(circle at 35% 35%, rgba(150, 160, 175, 0.4), rgba(85, 95, 115, 0.7) 40%, rgba(45, 55, 85, 0.9) 100%)',
            boxShadow: 'inset -6px -6px 12px rgba(0, 0, 0, 0.6), inset 3px 3px 6px rgba(255, 255, 255, 0.1)'
          }} />

          {/* Medium craters */}
          <div className="absolute rounded-full" style={{
            top: '35%', left: '65%', width: '35px', height: '35px',
            background: 'radial-gradient(circle at 38% 38%, rgba(160, 170, 185, 0.45), rgba(90, 100, 125, 0.75) 50%, rgba(50, 60, 90, 0.85) 100%)',
            boxShadow: 'inset -5px -5px 10px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.08)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '70%', left: '25%', width: '30px', height: '30px',
            background: 'radial-gradient(circle at 40% 40%, rgba(155, 165, 180, 0.4), rgba(85, 95, 120, 0.7) 50%, rgba(50, 60, 85, 0.8) 100%)',
            boxShadow: 'inset -4px -4px 8px rgba(0, 0, 0, 0.5), inset 2px 2px 4px rgba(255, 255, 255, 0.08)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '45%', left: '70%', width: '25px', height: '25px',
            background: 'radial-gradient(circle at 35% 35%, rgba(165, 175, 190, 0.4), rgba(95, 105, 130, 0.65) 50%, rgba(55, 65, 95, 0.75) 100%)',
            boxShadow: 'inset -3px -3px 6px rgba(0, 0, 0, 0.4), inset 1px 1px 3px rgba(255, 255, 255, 0.06)'
          }} />

          {/* Small detailed craters for texture */}
          <div className="absolute rounded-full" style={{
            top: '28%', left: '40%', width: '16px', height: '16px',
            background: 'radial-gradient(circle at 35% 35%, rgba(140, 150, 165, 0.35), rgba(80, 90, 110, 0.6) 100%)',
            boxShadow: 'inset -2px -2px 4px rgba(0, 0, 0, 0.4)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '62%', left: '55%', width: '18px', height: '18px',
            background: 'radial-gradient(circle at 35% 35%, rgba(145, 155, 170, 0.35), rgba(85, 95, 115, 0.6) 100%)',
            boxShadow: 'inset -2px -2px 4px rgba(0, 0, 0, 0.3)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '40%', left: '25%', width: '14px', height: '14px',
            background: 'radial-gradient(circle at 35% 35%, rgba(150, 160, 175, 0.3), rgba(90, 100, 120, 0.55) 100%)',
            boxShadow: 'inset -1.5px -1.5px 3px rgba(0, 0, 0, 0.3)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '75%', left: '60%', width: '12px', height: '12px',
            background: 'radial-gradient(circle at 35% 35%, rgba(140, 150, 165, 0.3), rgba(85, 95, 110, 0.5) 100%)',
            boxShadow: 'inset -1px -1px 2px rgba(0, 0, 0, 0.3)'
          }} />
          <div className="absolute rounded-full" style={{
            top: '50%', left: '35%', width: '13px', height: '13px',
            background: 'radial-gradient(circle at 35% 35%, rgba(155, 165, 180, 0.3), rgba(90, 100, 125, 0.55) 100%)',
            boxShadow: 'inset -1.5px -1.5px 3px rgba(0, 0, 0, 0.3)'
          }} />

          {/* Moon ridge lines for surface detail */}
          <div className="absolute" style={{
            top: '25%', left: '15%', width: '80px', height: '2px',
            background: 'linear-gradient(90deg, transparent, rgba(200, 210, 220, 0.2), transparent)',
            opacity: 0.5
          }} />
          <div className="absolute" style={{
            top: '65%', left: '20%', width: '70px', height: '1.5px',
            background: 'linear-gradient(90deg, transparent, rgba(180, 190, 205, 0.15), transparent)',
            opacity: 0.4
          }} />
        </motion.div>

        {/* Enhanced Moon glow aura with multiple layers */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(79, 172, 254, 0.2) 0%, rgba(34, 211, 238, 0.1) 30%, transparent 70%)',
            boxShadow: '0 0 120px rgba(79, 172, 254, 0.25)'
          }}
          animate={{ 
            scale: [1, 1.12, 1],
            opacity: [0.6, 0.9, 0.6]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Secondary moon halo */}
        <motion.div
          className="absolute top-20 right-20 w-[420px] h-[420px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.08) 0%, transparent 60%)',
            boxShadow: '0 0 80px rgba(34, 211, 238, 0.1)'
          }}
          animate={{ 
            scale: [1, 1.08, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />

        {/* Twinkling stars in background */}
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full bg-white shadow-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${0.5 + Math.random() * 2.5}px`,
              height: `${0.5 + Math.random() * 2.5}px`,
              boxShadow: `0 0 ${2 + Math.random() * 3}px rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`
            }}
            animate={{
              opacity: [0.1, 0.9, 0.1],
              scale: [0.4, 1.4, 0.4],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Shooting stars effect */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`shooting-star-${i}`}
            className="absolute"
            style={{
              left: '90%',
              top: `${20 + i * 25}%`,
              width: '150px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.8), rgba(34, 211, 238, 0.4), transparent)',
              filter: 'drop-shadow(0 0 4px rgba(79, 172, 254, 0.6))',
            }}
            animate={{
              x: [-200, -1500],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 2.5 + i * 0.5,
              repeat: Infinity,
              delay: i * 3,
              ease: "easeIn"
            }}
          />
        ))}

        {/* Nebula clouds */}
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(79, 172, 254, 0.25) 0%, rgba(34, 211, 238, 0.1) 40%, transparent 70%)',
          }}
          animate={{ 
            x: [0, 40, 0],
            y: [0, -40, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2) 0%, rgba(168, 85, 247, 0.08) 40%, transparent 70%)',
          }}
          animate={{ 
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Additional cosmic nebula layer */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(217, 70, 239, 0.15) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 80%)',
          }}
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Central radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cosmic-radial opacity-40" />
        
        {/* Orbital rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border border-primary/10 backdrop-blur-sm"
              style={{
                width: `${300 + ring * 150}px`,
                height: `${300 + ring * 150}px`,
                left: `${-(150 + ring * 75)}px`,
                top: `${-(150 + ring * 75)}px`,
              }}
              animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
              transition={{
                duration: 30 + ring * 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${1 + Math.random() * 3}px`,
                height: `${1 + Math.random() * 3}px`,
                background: i % 3 === 0 ? 'rgba(79, 172, 254, 0.8)' : i % 3 === 1 ? 'rgba(34, 211, 238, 0.7)' : 'rgba(168, 85, 247, 0.6)',
                boxShadow: `0 0 ${3 + Math.random() * 4}px currentColor`
              }}
              animate={{
                y: [0, -150, 0],
                x: [0, Math.random() * 80 - 40, 0],
                opacity: [0, 0.8, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Glow orbs floating effect */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`glow-orb-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${40 + i * 20}px`,
              height: `${40 + i * 20}px`,
              background: i % 2 === 0 
                ? 'radial-gradient(circle, rgba(79, 172, 254, 0.3), transparent 70%)'
                : 'radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent 70%)',
              left: `${15 + i * 20}%`,
              top: `${20 + i * 15}%`
            }}
            animate={{
              y: [0, 30 + i * 10, 0],
              x: [0, Math.random() * 30 - 15, 0],
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{
              duration: 6 + i * 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground mb-6"
        >
          Welcome to my universe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4 tracking-tight"
        >
          Hi, I'm{" "}
          <span className="text-gradient-cosmic animate-gradient inline-block">
            Shashank Kumar
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-primary font-medium mb-6"
        >
          Full Stack Developer | UI/UX Enthusiast | Problem Solver
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed"
        >
          Building modern, scalable, and impactful digital products that push
          boundaries and create meaningful experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="cosmic" 
              size="lg" 
              onClick={scrollToProjects}
              className="font-semibold shadow-lg shadow-primary/50"
            >
              <Folder className="mr-2 h-5 w-5" />
              View Projects
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="glass" 
              size="lg" 
              onClick={handleResumeClick}
              className="font-semibold border-primary/30 hover:border-primary/60"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
