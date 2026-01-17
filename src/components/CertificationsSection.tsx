import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Award, Sparkles, Download, X, Filter } from "lucide-react";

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
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const filteredCerts = selectedCategory === "All" 
    ? certificates 
    : certificates.filter(c => c.category === selectedCategory);

  return (
    <section ref={ref} id="certifications" className="relative py-24 px-4 md:px-8 bg-gradient-to-b from-background via-background/80 to-background overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute top-10 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
          animate={{ y: [0, 40, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-10 -right-40 w-80 h-80 bg-cosmic-cyan/10 rounded-full blur-3xl"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-14"
        >
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-5 md:mb-6">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity }}>
              <Award className="w-8 md:w-10 h-8 md:h-10 text-cosmic-cyan" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="bg-gradient-to-r from-white via-cosmic-cyan to-primary bg-clip-text text-transparent">
                My Certifications
              </span>
            </h2>
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity }}>
              <Sparkles className="w-8 md:w-10 h-8 md:h-10 text-primary" />
            </motion.div>
          </div>
          <p className="text-white/70 text-sm md:text-base max-w-3xl mx-auto leading-relaxed font-medium">
            Professional certifications across multiple domains showcasing expertise and continuous learning.
          </p>
        </motion.div>

        {/* Stats Section - Top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-3 gap-3 md:gap-4 max-w-2xl mx-auto mb-14 md:mb-16"
        >
          {[
            { label: "Earned", value: "19+", color: "from-cosmic-cyan" },
            { label: "Categories", value: "6+", color: "from-primary" },
            { label: "Year", value: "2024", color: "from-cosmic-magenta" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-4 md:p-5 rounded-lg border border-white/15 hover:border-cosmic-cyan/40 bg-gradient-to-br from-white/8 to-white/3 hover:from-white/12 hover:to-white/8 transition-all duration-300 text-center backdrop-blur-sm group cursor-pointer"
            >
              <div className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${stat.color} to-primary bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform`}>
                {stat.value}
              </div>
              <p className="text-xs text-white/70 uppercase tracking-widest font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-14"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-cosmic-cyan to-primary text-black shadow-lg shadow-cosmic-cyan/50 scale-105"
                  : "bg-white/8 text-white/90 hover:bg-white/15 border border-white/20 hover:border-cosmic-cyan/50"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Certificates Grid - Enhanced */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 mb-16"
        >
          {filteredCerts.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer"
            >
              {/* Gradient Border Wrapper */}
              <div className="p-0.5 rounded-2xl bg-gradient-to-br from-cosmic-cyan/40 via-primary/30 to-cosmic-magenta/20 group-hover:from-cosmic-cyan/60 group-hover:via-primary/40 group-hover:to-cosmic-magenta/30 transition-all duration-500">
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative h-80 rounded-xl overflow-hidden backdrop-blur-xl border border-white/5 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cosmic-cyan/40 bg-gradient-to-br from-slate-900/80 via-slate-800/60 to-slate-900/40"
                >
                {/* Enhanced Gradient Overlay */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} via-transparent to-cosmic-magenta/10 opacity-20 group-hover:opacity-35 transition-opacity duration-300`}
                  animate={{ opacity: [0.2, 0.3, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Image Container */}
                {cert.type === "image" && cert.imageUrl && (
                  <div className="absolute inset-0">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  </div>
                )}

                {/* PDF Icon - Enhanced */}
                {cert.type === "pdf" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cosmic-cyan/10 via-transparent to-primary/10">
                    <motion.div
                      animate={{ y: [0, -12, 0], scale: [1, 1.05, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="text-8xl opacity-50 group-hover:opacity-70 transition-opacity duration-300 drop-shadow-2xl"
                    >
                      📄
                    </motion.div>
                  </div>
                )}

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-6 z-10">
                  {/* Top Badge */}
                  <div className="flex justify-between items-start gap-2">
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.1 }}
                      className="text-4xl md:text-5xl drop-shadow-2xl filter brightness-110"
                    >
                      {cert.icon}
                    </motion.span>
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.15 }}
                      className={`text-xs font-black px-3 py-1.5 rounded-lg bg-gradient-to-r ${cert.color} via-primary/40 to-background/40 text-white shadow-xl backdrop-blur-lg border border-white/40 uppercase tracking-widest hover:border-white/60 transition-all duration-300`}
                    >
                      {cert.type === "pdf" ? "PDF" : "IMAGE"}
                    </motion.span>
                  </div>

                  {/* Bottom Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.05 + 0.2, duration: 0.4 }}
                    className="space-y-2 backdrop-blur-sm bg-gradient-to-t from-slate-900/60 via-slate-900/30 to-transparent p-3 rounded-lg border border-white/10"
                  >
                    {/* Title */}
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-cosmic-cyan transition-colors duration-300 line-clamp-2 leading-snug">
                      {cert.title}
                    </h3>

                    {/* Issuer & Date Row */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <p className="text-white/70 font-semibold truncate">by {cert.issuer}</p>
                      <span className="text-cosmic-cyan/80 font-semibold whitespace-nowrap">{cert.date}</span>
                    </div>
                  </motion.div>
                </div>

                {/* Shimmer Effect - Enhanced */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-cosmic-cyan/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8 }}
                />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Enhanced Modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-gradient-to-br from-slate-900 via-slate-900/95 to-cosmic-cyan/10 rounded-3xl overflow-hidden border border-cosmic-cyan/40 shadow-2xl shadow-cosmic-cyan/30"
          >
            {/* Animated Background Orbs */}
            <motion.div 
              className="absolute top-0 right-0 w-96 h-96 bg-cosmic-cyan/20 rounded-full blur-3xl -z-0"
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.15, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedCert(null)}
              className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-gradient-to-br from-cosmic-cyan/40 to-primary/40 hover:from-cosmic-cyan/60 hover:to-primary/60 flex items-center justify-center text-white border-2 border-cosmic-cyan/60 transition-all duration-300 shadow-lg"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Modal Content */}
            <div className="relative z-10 p-8 md:p-10 lg:p-12">
              {/* Header Section */}
              <motion.div className="mb-10">
                <div className="flex items-start gap-5 md:gap-6 mb-6">
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="text-5xl md:text-6xl drop-shadow-lg flex-shrink-0"
                  >
                    {selectedCert.icon}
                  </motion.span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-cosmic-cyan to-primary bg-clip-text text-transparent mb-2 leading-snug">
                      {selectedCert.title}
                    </h3>
                    <p className="text-cosmic-cyan font-semibold text-base mb-3">{selectedCert.issuer}</p>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "80px" }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-1 bg-gradient-to-r from-cosmic-cyan to-primary rounded-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Certificate Display */}
                <motion.div
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="md:col-span-2 rounded-xl overflow-hidden border border-cosmic-cyan/40 bg-white/5 backdrop-blur-sm min-h-72 flex items-center justify-center"
                >
                  {selectedCert.type === "image" && selectedCert.imageUrl ? (
                    <img
                      src={selectedCert.imageUrl}
                      alt={selectedCert.title}
                      className="w-full h-full object-contain p-4"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                      <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="text-9xl"
                      >
                        📄
                      </motion.div>
                      <div>
                        <p className="text-white text-xl font-bold mb-2">PDF Certificate</p>
                        <p className="text-cosmic-cyan text-sm">Click download to view full document</p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Info Section */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-4"
                >
                  {/* Category */}
                  <div className="p-4 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur">
                    <p className="text-xs text-cosmic-cyan font-bold uppercase tracking-widest mb-1">Category</p>
                    <p className="text-base font-semibold text-white">{selectedCert.category}</p>
                  </div>

                  {/* Issuer */}
                  <div className="p-4 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur">
                    <p className="text-xs text-cosmic-cyan font-bold uppercase tracking-widest mb-1">Issued By</p>
                    <p className="text-base font-semibold text-white">{selectedCert.issuer}</p>
                  </div>

                  {/* Date */}
                  <div className="p-4 rounded-lg bg-gradient-to-br from-cosmic-cyan/20 to-primary/20 border border-cosmic-cyan/40 backdrop-blur">
                    <p className="text-xs text-cosmic-cyan font-bold uppercase tracking-widest mb-1">📅 Date Earned</p>
                    <p className="text-base font-semibold text-cosmic-cyan">{selectedCert.date}</p>
                  </div>

                  {/* Type */}
                  <div className="p-4 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur">
                    <p className="text-xs text-cosmic-cyan font-bold uppercase tracking-widest mb-1">Type</p>
                    <p className={`text-base font-semibold ${selectedCert.type === "pdf" ? "text-primary" : "text-cosmic-cyan"}`}>
                      {selectedCert.type === "pdf" ? "PDF Document" : "Certificate Image"}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Download Button */}
              {selectedCert.pdfUrl && (
                <motion.a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-3 px-8 py-3 rounded-lg bg-gradient-to-r from-cosmic-cyan to-primary hover:from-cosmic-cyan/90 hover:to-primary/90 text-white font-bold text-base border border-white/20 transition-all duration-300 shadow-lg shadow-cosmic-cyan/50"
                >
                  <Download className="w-6 h-6" />
                  Download Certificate
                </motion.a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};
