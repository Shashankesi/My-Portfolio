import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FloatingCube3D, Tilt3DCard } from "./Cosmic3D";

const socialLinks = [
  { icon: Github, href: "https://github.com/Shashankesi", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shashank-kumar-846b24289/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:shashankesi224@gmail.com", label: "Email" },
  { icon: MessageCircle, href: "https://wa.me/916201460006", label: "WhatsApp" },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent! 🚀",
      description: "Thanks for reaching out. I'll get back to you soon!",
    });
    
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Animated background elements */}
      <motion.div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cosmic-radial opacity-20"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Smooth GPU-composited glowing orbs */}
      <motion.div 
        className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.16), transparent 70%)",
        }}
        animate={{
          x: [0, 35, 0],
          y: [0, -35, 0],
          scale: [1, 1.12, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div 
        className="pointer-events-none absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full will-change-transform transform-gpu"
        style={{
          background: "radial-gradient(circle, rgba(79, 172, 254, 0.14), transparent 70%)",
        }}
        animate={{
          x: [0, -25, 0],
          y: [0, 25, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <FloatingCube3D size={50} duration={20} color="mixed" className="hidden lg:block absolute top-20 left-16 opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-sm uppercase tracking-[0.2em] text-primary mb-4"
            animate={isInView ? { opacity: [0, 1] } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Get in Touch
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Let's Build <span className="text-gradient-cosmic">Something</span>
          </h3>
          <motion.p 
            className="text-muted-foreground max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Have a project in mind? Let's build something impactful together.
          </motion.p>
        </motion.div>

        <div className="max-w-2xl mx-auto group">
          <Tilt3DCard maxTilt={3.5} glareOpacity={0.07} className="rounded-3xl">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong rounded-3xl p-8 md:p-10 border border-primary/15 hover:border-primary/35 transition-smooth"
            >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Your Name
                  </label>
                  <Input
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="glass border-primary/20 focus:border-primary/50 focus:glow-purple transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Your Email
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="glass border-primary/20 focus:border-primary/50 focus:glow-purple transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Your Message
                </label>
                <Textarea
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="glass border-primary/20 focus:border-primary/50 focus:glow-purple transition-all resize-none"
                />
              </div>

              <Button
                type="submit"
                variant="cosmic"
                size="lg"
                className="w-full font-semibold shadow-lg shadow-primary/50 hover:shadow-primary/70 transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                    <Send className="w-5 h-5 mr-2" />
                  </motion.div>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>

            {/* Contact Info and Social links */}
            <div className="mt-10 pt-8 border-t border-border">
              {/* Direct Contact Methods */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="glass rounded-xl p-4 text-center border border-primary/10 hover:border-primary/30 hover:glow-purple transition-all duration-300"
                >
                  <Mail className="w-5 h-5 text-cosmic-cyan mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">Email</p>
                  <a href="mailto:shashankesi224@gmail.com" className="text-sm font-semibold text-primary hover:text-cosmic-cyan transition-colors break-all">
                    shashankesi224@gmail.com
                  </a>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="glass rounded-xl p-4 text-center border border-primary/10 hover:border-primary/30 hover:glow-purple transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5 text-cosmic-cyan mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground mb-1">WhatsApp</p>
                  <a href="https://wa.me/916201460006" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-cosmic-cyan transition-colors">
                    +91 6201460006
                  </a>
                </motion.div>
              </div>

              <p className="text-center text-muted-foreground mb-6 text-sm">
                Or connect with me on social media
              </p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass w-12 h-12 rounded-full flex items-center justify-center text-muted-foreground hover:text-cosmic-cyan hover:glow-cyan transition-all"
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
};
