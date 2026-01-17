import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/Shashankesi", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shashank-kumar-846b24289/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:shashankesi224@gmail.com", label: "Email" },
  { icon: MessageCircle, href: "https://wa.me/916201460006", label: "WhatsApp" },
];

export const Footer = () => {
  return (
    <footer className="relative py-16">
      {/* Glow divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          {/* Social Links */}
          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-cosmic-cyan transition-colors p-2"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                title={social.label}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="text-gradient-cosmic font-medium">Shashank Kumar</span>
            {" — "}Building the future, one project at a time.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
