import { Navbar } from "@/components/Navbar";
import { ParticleField } from "@/components/ParticleField";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";
import { CosmicCursorGlow } from "@/components/Cosmic3D";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { JourneySection } from "@/components/JourneySection";
import ExperienceSection from "@/components/ExperienceSection";
import AchievementsSection from "@/components/AchievementsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip relative">
      {/* Subtle dark cyber grid backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-cyber-grid opacity-30 z-0" />

      {/* Dynamic cursor spotlight */}
      <CosmicCursorGlow />

      {/* Scroll progress indicator & back-to-top */}
      <ScrollEnhancements />

      {/* Particle background */}
      <ParticleField />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <AboutSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <SkillsSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <ProjectsSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <JourneySection />
        <div className="section-divider max-w-5xl mx-auto" />
        <ExperienceSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <AchievementsSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <CertificationsSection />
        <div className="section-divider max-w-5xl mx-auto" />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
