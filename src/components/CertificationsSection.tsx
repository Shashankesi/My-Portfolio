import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Sparkles,
  Download,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileText,
} from "lucide-react";
import {
  FloatingCube3D,
  OrbitalAtom3D,
  ScrollParallax3D,
  Tilt3DCard,
} from "./Cosmic3D";

// Import images
import img5g from "../images/5g.png";
import imgAi from "../images/Ai.png";
import imgComsoc from "../images/comsoc.png";
import imgDbms from "../images/dbms.png";
import imgDbms1 from "../images/dbms1.png";
import imgDbms2 from "../images/dbms2.png";
import imgDbms3 from "../images/dbms3.png";
import imgDbms4 from "../images/dbms4.png";
import imgLoreal from "../images/loreal.png";
import imgSql from "../images/sql.png";
import imgTest from "../images/test.png";
import imgTvsCredit from "../images/tvs credit.png";
import imgVriksh from "../images/vriksh.png";
import imgWeb from "../images/web.png";

// Import PDFs
import pdfDataScience from "../images/data science analysis.pdf";
import pdfJava from "../images/java.pdf";
import pdfProbability from "../images/probabilty and statistics.pdf";
import pdfProbability2 from "../images/prability and statitistics 2.pdf";
import pdfProbability3 from "../images/probabilty.pdf";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  category: "AI" | "Web" | "Databases" | "Networking" | "Business" | "Other";
  type: "image" | "pdf";
  imageUrl?: string;
  pdfUrl?: string;
  icon: string;
  color: string;
}

const certificates: Certificate[] = [
  { id: 1, title: "5G Technology Fundamentals", issuer: "Tech Academy", date: "2024", category: "Networking", type: "image", imageUrl: img5g, icon: "📡", color: "from-amber-500" },
  { id: 2, title: "Artificial Intelligence Essentials", issuer: "AI Institute", date: "2024", category: "AI", type: "image", imageUrl: imgAi, icon: "🤖", color: "from-violet-500" },
  { id: 3, title: "Computer Society Certification", issuer: "IEEE ComSoc", date: "2024", category: "Other", type: "image", imageUrl: imgComsoc, icon: "🏛️", color: "from-blue-500" },
  { id: 4, title: "Database Management Systems", issuer: "Tech Education", date: "2024", category: "Databases", type: "image", imageUrl: imgDbms, icon: "🗄️", color: "from-emerald-500" },
  { id: 5, title: "DBMS Advanced Concepts", issuer: "Database Institute", date: "2024", category: "Databases", type: "image", imageUrl: imgDbms1, icon: "🗄️", color: "from-emerald-500" },
  { id: 6, title: "DBMS Query Optimization", issuer: "Data Academy", date: "2024", category: "Databases", type: "image", imageUrl: imgDbms2, icon: "🗄️", color: "from-emerald-500" },
  { id: 7, title: "DBMS Architecture & Design", issuer: "System Design Institute", date: "2024", category: "Databases", type: "image", imageUrl: imgDbms3, icon: "🗄️", color: "from-emerald-500" },
  { id: 8, title: "DBMS Performance Tuning", issuer: "Performance Academy", date: "2024", category: "Databases", type: "image", imageUrl: imgDbms4, icon: "🗄️", color: "from-emerald-500" },
  { id: 11, title: "L'Oreal Sustainability Course", issuer: "L'Oreal Group", date: "2024", category: "Business", type: "image", imageUrl: imgLoreal, icon: "♻️", color: "from-green-500" },
  { id: 12, title: "SQL Database Expert", issuer: "SQL Academy", date: "2024", category: "Databases", type: "image", imageUrl: imgSql, icon: "🗄️", color: "from-emerald-500" },
  { id: 13, title: "Testing & Quality Assurance", issuer: "QA Institute", date: "2024", category: "Web", type: "image", imageUrl: imgTest, icon: "✅", color: "from-cyan-500" },
  { id: 14, title: "TVS Credit Financial Services", issuer: "TVS Credit", date: "2024", category: "Business", type: "image", imageUrl: imgTvsCredit, icon: "💰", color: "from-rose-500" },
  { id: 17, title: "Vriksh Environmental Initiative", issuer: "Vriksh Foundation", date: "2024", category: "Other", type: "image", imageUrl: imgVriksh, icon: "🌱", color: "from-lime-500" },
  { id: 19, title: "Web Development Mastery", issuer: "Web Academy", date: "2024", category: "Web", type: "image", imageUrl: imgWeb, icon: "🌐", color: "from-blue-500" },
  // PDF Certificates
  { id: 20, title: "Data Science & Analysis", issuer: "Analytics Institute", date: "2024", category: "AI", type: "pdf", pdfUrl: pdfDataScience, icon: "📊", color: "from-indigo-500" },
  { id: 21, title: "Java Programming Expert", issuer: "Java Academy", date: "2024", category: "Web", type: "pdf", pdfUrl: pdfJava, icon: "☕", color: "from-orange-500" },
  { id: 22, title: "Probability & Statistics", issuer: "Statistics Institute", date: "2024", category: "AI", type: "pdf", pdfUrl: pdfProbability, icon: "📈", color: "from-pink-500" },
  { id: 23, title: "Probability Theory Advanced", issuer: "Math Academy", date: "2024", category: "AI", type: "pdf", pdfUrl: pdfProbability2, icon: "🎲", color: "from-purple-500" },
  { id: 24, title: "Probability Fundamentals", issuer: "Core Math Institute", date: "2024", category: "Business", type: "pdf", pdfUrl: pdfProbability3, icon: "📐", color: "from-cyan-500" },
];

const categories = ["All", "AI", "Web", "Databases", "Networking", "Business", "Other"];

export const CertificationsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const filteredCerts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return certificates.filter((c) => {
      const matchesCat = selectedCategory === "All" || c.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        c.title.toLowerCase().includes(query) ||
        c.issuer.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const currentModalIndex = selectedCert
    ? filteredCerts.findIndex((c) => c.id === selectedCert.id)
    : -1;

  const showPrevCert = () => {
    if (filteredCerts.length === 0 || currentModalIndex < 0) return;
    const prevIdx = (currentModalIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setSelectedCert(filteredCerts[prevIdx]);
  };

  const showNextCert = () => {
    if (filteredCerts.length === 0 || currentModalIndex < 0) return;
    const nextIdx = (currentModalIndex + 1) % filteredCerts.length;
    setSelectedCert(filteredCerts[nextIdx]);
  };

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
      if (e.key === "ArrowLeft") showPrevCert();
      if (e.key === "ArrowRight") showNextCert();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <section
      ref={ref}
      id="certifications"
      className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-10 -left-40 w-[440px] h-[440px] rounded-full will-change-transform transform-gpu"
          style={{
            background: "radial-gradient(circle, hsl(270 91% 65% / 0.14) 0%, transparent 70%)",
          }}
          animate={{ y: [0, 35, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 -right-40 w-[440px] h-[440px] rounded-full will-change-transform transform-gpu"
          style={{
            background: "radial-gradient(circle, hsl(190 95% 50% / 0.14) 0%, transparent 70%)",
          }}
          animate={{ y: [0, -35, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Scroll-parallax 3D objects */}
      <ScrollParallax3D offset={34} className="hidden lg:block absolute top-24 right-14">
        <FloatingCube3D size={54} duration={21} color="cyan" className="opacity-75" />
      </ScrollParallax3D>
      <ScrollParallax3D offset={-28} className="hidden lg:block absolute bottom-24 left-12">
        <OrbitalAtom3D size={86} duration={15} className="opacity-70" />
      </ScrollParallax3D>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cosmic-cyan/35 mb-6">
            <ShieldCheck className="w-4 h-4 text-cosmic-cyan" />
            <span className="text-xs font-bold uppercase tracking-widest text-cosmic-cyan">
              Verified Credentials Vault
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 mb-5">
            <Award className="w-8 md:w-10 h-8 md:h-10 text-cosmic-cyan" />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black">
              My <span className="text-gradient-cosmic animate-gradient">Certifications</span>
            </h2>
            <Sparkles className="w-8 md:w-10 h-8 md:h-10 text-primary" />
          </div>

          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Professional certifications across AI, databases, web engineering, networking, and analytics — click any credential to inspect in 3D vault view.
          </p>
        </motion.div>

        {/* Top 3D Stat Cards */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 max-w-2xl mx-auto mb-10">
          {[
            { label: "Earned", value: `${certificates.length}+` },
            { label: "Categories", value: `${categories.length - 1}` },
            { label: "Formats", value: "IMG & PDF" },
          ].map((stat) => (
            <div key={stat.label} className="group h-full">
              <Tilt3DCard maxTilt={8} glareOpacity={0.12} className="rounded-2xl">
                <div className="p-4 md:p-5 rounded-2xl border border-white/10 group-hover:border-cosmic-cyan/45 bg-[#070512]/90 transition-smooth text-center">
                  <div className="text-2xl md:text-3xl font-display font-black text-gradient-cosmic mb-1">
                    {stat.value}
                  </div>
                  <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-bold">
                    {stat.label}
                  </p>
                </div>
              </Tilt3DCard>
            </div>
          ))}
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-5 mb-12">
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search certifications by title or issuer..."
              aria-label="Search certifications"
              className="w-full pl-11 pr-10 py-3 rounded-xl glass text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-cosmic-cyan/50 transition-smooth"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear certification search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === "All"
                  ? certificates.length
                  : certificates.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full font-semibold text-xs md:text-sm transition-colors duration-300 ${
                    isSelected ? "text-white" : "glass text-muted-foreground hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="certCategoryPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cosmic-cyan to-primary shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                    />
                  )}
                  <span className="relative z-10">
                    {cat} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Certificates Grid */}
        {filteredCerts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 mb-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.025, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setSelectedCert(cert)}
                  className="group cursor-pointer h-full"
                >
                  <Tilt3DCard maxTilt={8} glareOpacity={0.14} className="rounded-2xl">
                    <div className="relative h-80 rounded-2xl overflow-hidden border border-white/10 group-hover:border-cosmic-cyan/50 bg-[#070512]/90 transition-smooth group-hover:shadow-[0_24px_55px_-15px_rgba(34,211,238,0.25)]">
                      {/* Image Preview */}
                      {cert.type === "image" && cert.imageUrl ? (
                        <div className="absolute inset-0">
                          <img
                            src={cert.imageUrl}
                            alt={cert.title}
                            loading="lazy"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700 ease-out"
                          />
                          {/* Deep dark obsidian scrim for high contrast */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#05020e] via-[#05020e]/70 to-[#05020e]/30" />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/15 via-[#070512] to-cosmic-cyan/15">
                          <FileText className="w-20 h-20 text-cosmic-cyan/40 group-hover:text-cosmic-cyan/70 group-hover:scale-110 transition-all duration-500" />
                        </div>
                      )}

                      {/* Card Foreground Content */}
                      <div className="relative z-10 h-full flex flex-col justify-between p-5">
                        {/* Top Badges */}
                        <div className="flex justify-between items-center gap-2" style={{ transform: "translateZ(18px)" }}>
                          <span className="text-2xl drop-shadow-md">{cert.icon}</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-white/85 uppercase tracking-wider">
                              {cert.category}
                            </span>
                            <span
                              className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border ${
                                cert.type === "pdf"
                                  ? "bg-primary/25 border-primary/50 text-purple-200"
                                  : "bg-cosmic-cyan/20 border-cosmic-cyan/50 text-cosmic-cyan"
                              }`}
                            >
                              {cert.type === "pdf" ? "PDF" : "VERIFIED"}
                            </span>
                          </div>
                        </div>

                        {/* Bottom Info */}
                        <div className="p-3.5 rounded-xl bg-[#05020e]/85 backdrop-blur-md border border-white/10 group-hover:border-cosmic-cyan/35 transition-colors">
                          <h3 className="text-sm md:text-base font-bold text-white group-hover:text-cosmic-cyan transition-colors line-clamp-2 leading-snug mb-1.5">
                            {cert.title}
                          </h3>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <p className="text-muted-foreground font-medium truncate">
                              {cert.issuer}
                            </p>
                            <span className="text-cosmic-cyan/90 font-semibold whitespace-nowrap">
                              {cert.date}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-14 mb-12 glass rounded-2xl max-w-md mx-auto">
            <p className="text-white/80 font-medium mb-3">
              No certifications match "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 rounded-xl glass border border-cosmic-cyan/40 text-xs font-semibold text-cosmic-cyan hover:bg-cosmic-cyan/15"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Credential Vault Modal with Prev/Next Navigation */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#070512] rounded-3xl overflow-hidden border border-cosmic-cyan/40 shadow-[0_25px_75px_rgba(34,211,238,0.28)]"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between px-6 md:px-10 pt-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-cosmic-cyan">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    CREDENTIAL {currentModalIndex + 1} / {filteredCerts.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrevCert}
                    aria-label="Previous certificate"
                    className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cosmic-cyan/20 flex items-center justify-center text-white border border-white/15 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextCert}
                    aria-label="Next certificate"
                    className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-cosmic-cyan/20 flex items-center justify-center text-white border border-white/15 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate modal"
                    className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-red-500/30 flex items-center justify-center text-white border border-white/20 transition-colors ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 p-6 md:p-10">
                <div className="flex items-start gap-4 md:gap-5 mb-7">
                  <span className="text-4xl md:text-5xl flex-shrink-0">{selectedCert.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient-cosmic mb-1 leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="text-cosmic-cyan font-semibold text-sm md:text-base">
                      {selectedCert.issuer}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-7">
                  <div className="md:col-span-2 rounded-2xl overflow-hidden border border-white/15 bg-black/50 min-h-64 max-h-[380px] flex items-center justify-center">
                    {selectedCert.type === "image" && selectedCert.imageUrl ? (
                      <img
                        src={selectedCert.imageUrl}
                        alt={selectedCert.title}
                        className="w-full h-full max-h-[370px] object-contain p-3"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
                        <FileText className="w-16 h-16 text-cosmic-cyan" />
                        <p className="text-white text-lg font-bold">PDF Certificate</p>
                        <p className="text-muted-foreground text-sm">
                          Use the button below to open or download the full document.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                      <p className="text-[11px] text-cosmic-cyan font-bold uppercase tracking-widest mb-1">
                        Category
                      </p>
                      <p className="text-sm font-semibold text-white">{selectedCert.category}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                      <p className="text-[11px] text-cosmic-cyan font-bold uppercase tracking-widest mb-1">
                        Issued By
                      </p>
                      <p className="text-sm font-semibold text-white">{selectedCert.issuer}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                      <p className="text-[11px] text-cosmic-cyan font-bold uppercase tracking-widest mb-1">
                        Date Earned
                      </p>
                      <p className="text-sm font-semibold text-cosmic-cyan">{selectedCert.date}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                      <p className="text-[11px] text-cosmic-cyan font-bold uppercase tracking-widest mb-1">
                        Format
                      </p>
                      <p className="text-sm font-semibold text-white">
                        {selectedCert.type === "pdf" ? "PDF Document" : "Verified Image"}
                      </p>
                    </div>
                  </div>
                </div>

                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cosmic-cyan to-primary text-white font-bold text-sm md:text-base transition-smooth hover:shadow-[0_0_24px_rgba(34,211,238,0.4)]"
                  >
                    <Download className="w-5 h-5" />
                    Open / Download Certificate PDF
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
