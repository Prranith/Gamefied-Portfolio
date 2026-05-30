import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Briefcase, FileText, ChevronRight, CheckCircle, ExternalLink, ShieldCheck } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { WaxSeal } from "../palace/WaxSeal";
import { LightBeam } from "../palace/LightBeam";

export const ArchiveWing: React.FC = () => {
  const [activeDossier, setActiveDossier] = useState<string | null>(null);

  // Combine corporate experience with research publications for a magnificent complete dossier hall!
  const allDossiers = [
    {
      id: "cyberguard",
      type: "job",
      company: "CyberGuard360",
      role: "Research & Development Intern",
      duration: "Jan 2025 -- Jul 2025",
      summary: "Constructed the Sentinel360 -- a full Windows kernel & system monitoring agent.",
      keyMetric: "Monitored 1 Gbps traffic, achieved 500+ packs/sec throughput with sub-10ms events",
      highlights: [
        "Built Advanced Network Monitor: merged pcap/WFP network inspection and directory-telemetry layers.",
        "Programmed a multithreaded logging core in high-performance C++ resolving lock-contention and buffer queues under stress.",
        "Configured traffic simulation pipelines, evaluating HTTP, DNS, and FTP protocols for payload telemetry anomalies.",
        "Coded a responsive PyQt dashboard, organizing system logs, anomalies, and active threads in real-time."
      ],
      link: "https://drive.google.com/file/d/1GJkItKx2rdoslL9LEb-VQV-Sh6gNHZvY/view?usp=drive_link"
    },
    {
      id: "amazon-ml",
      type: "job",
      company: "Amazon ML Summer School",
      role: "Selected Participant (Top 3.7%)",
      duration: "Aug 2025 -- Sep 2025",
      summary: "Evaluated deep learning architectures, scalable inference pipelines, and distributed optimization patterns.",
      keyMetric: "Selected out of 80,000+ national applicants (besting 96.3% of candidates)",
      highlights: [
        "Mastered advanced networks under Amazon applied scientists, focusing on LLMs, computer vision, and recommendations.",
        "Analyzed systems scaling challenges, analyzing data caching, resource optimizations, and data loaders.",
        "Implemented distributed model training algorithms on multi-node topologies safely avoiding checkpoint losses."
      ],
      link: "https://drive.google.com/file/d/1uTTxbGarbYVfay3z2HEQrZYzwsPYzuPr/view?usp=sharing"
    },
    {
      id: "paddy-paper",
      type: "research",
      company: "CABI Digital Library, 2025",
      role: "Primary Author",
      duration: "Published 2025",
      summary: "Segmented complex Paddy crop territories using satellites.",
      keyMetric: "Acquired a remarkable 92% IoU mapping precision across 500+ km²",
      highlights: [
        "Engineered a novel convolutional geospatial model utilizing U-Net segmentation on satellite clusters.",
        "Optimized processing pipelines over Google Earth Engine, accelerating tile computations across vast land parcels.",
        "Delivered a peer-reviewed roadmap mapping automated, high-precision food resource surveillance systems."
      ],
      link: "https://www.cabidigitallibrary.org/doi/10.31220/agriRxiv.2025.00346"
    },
    {
      id: "network-paper",
      type: "research",
      company: "TechRxiv, 2025",
      role: "Primary Author",
      duration: "Published 2025",
      summary: "Published real-time kernel telemetry & security methodologies.",
      keyMetric: "95% threat classification with 40% falloff in false positives",
      highlights: [
        "Constructed Sentinel360 security framework integrating network traffic logs and active system file alerts.",
        "Evaluated classification accuracy across 50+ diverse attack scenarios (DOS, spoofing, anomalies).",
        "Decreased overall system false alerts by 40% via high-fidelity state tracking buffers."
      ],
      link: "https://www.techrxiv.org/users/911318/articles/1313340-advanced-network-monitor-a-novel-integrated-security-framework-for-windows-server-environments"
    }
  ];

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-[#0F0C09] flex flex-col justify-center items-center overflow-hidden">
      <LightBeam />

      {/* floor inlaid cyber timelines (glowing golden lines representing neon veins) */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-palace-amber/10 via-palace-gold/30 to-palace-amber/10 z-0 pointer-events-none hidden md:block" />

      <RoomTitle
        num={3}
        title="THE EXPERIENCE HALL"
        subtitle="Where corporate operations and peer-reviewed journals are preserved. Crack open a dossier to verify the battles won."
      />

      {/* Dossiers Grid */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 z-20 mt-8 relative">
        {allDossiers.map((d, index) => {
          return (
            <motion.div
              key={d.id}
              onClick={() => setActiveDossier(d.id)}
              className="group cursor-pointer rounded-xl border border-palace-gold/25 border-l-[4px] border-l-palace-gold p-6 hover:shadow-[0_25px_50px_rgba(0,0,0,0.85)] transition-all duration-300 relative overflow-hidden"
              style={{
                background: "linear-gradient(160deg, #2B2018 0%, #1C1510 100%)"
              }}
              whileHover={{ y: -4 }}
            >
              {/* Backlight Glow subtle gradient */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-palace-gold/10 to-transparent rounded-bl-full pointer-events-none" />

              {/* Company Logo Monogram circle */}
              <div className="flex items-center gap-4.5 mb-5 pb-3 border-b border-palace-gold-deep/20 relative">
                <div className="w-11 h-11 rounded-full border border-palace-gold/40 flex items-center justify-center text-palace-gold-bright font-display font-medium text-sm bg-palace-void tracking-tight shadow-md">
                  {d.company.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-sub text-sm text-palace-gold-bright tracking-wider uppercase leading-snug">
                    {d.company}
                  </h3>
                  <p className="font-serif text-[13px] italic text-[#FAF3E0]/75 leading-relaxed mt-0.5">
                    {d.role}
                  </p>
                </div>

                {/* Wax seal attached to top right corner as authentication stamp */}
                <div className="absolute top-0 right-0">
                  <WaxSeal text={d.type === "job" ? "CG" : "AI"} className="w-9 h-9 border-2" />
                </div>
              </div>

              {/* Dossier Body Summary */}
              <p className="font-serif text-[14.5px] leading-relaxed text-palace-cream italic mb-5">
                "{d.summary}"
              </p>

              {/* Corporate Metric highlight box */}
              <div className="p-3 bg-palace-void/60 border border-[#7A1F1F]/40 text-[13px] font-[#FAF3E0] flex items-center gap-2 mb-4">
                <ShieldCheck className="w-4 h-4 text-palace-gold-bright shrink-0" />
                <span className="leading-snug text-palace-cream/90">{d.keyMetric}</span>
              </div>

              {/* Read Full Dossier pill bottom layout */}
              <div className="flex justify-between items-center text-[11px] font-accent font-bold text-palace-gold-bright uppercase tracking-wider group-hover:text-palace-cream transition-colors">
                <span>{d.duration}</span>
                <span className="flex items-center gap-1">
                  <span>Examine folder</span>
                  <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Epic experience full manuscript modal details popup */}
      <AnimatePresence>
        {activeDossier && (() => {
          const d = allDossiers.find((x) => x.id === activeDossier)!;
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="texture-parchment p-8 rounded-2xl max-w-2xl w-full shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto relative no-scrollbar"
              >
                {/* Close Button top corner */}
                <button
                  onClick={() => setActiveDossier(null)}
                  className="absolute top-5 right-5 p-2 border border-stone-800/20 rounded-full hover:bg-stone-800/10 text-stone-800 transition-all font-mono text-sm tracking-widest uppercase font-black"
                >
                  [ CLOSE ]
                </button>

                <span className="font-mono text-[9px] tracking-[0.25em] text-[#7A1F1F] font-bold block mb-1">
                  CONFIDENTIAL ARCHIVE DOSSIER #{d.id.toUpperCase()}
                </span>
                
                <h3 className="font-display text-xl md:text-3xl text-stone-900 border-b-2 border-stone-800/40 pb-2 mb-1.5 leading-none font-bold uppercase tracking-wide">
                  {d.company}
                </h3>
                
                <p className="font-serif text-sm italic text-stone-700 leading-snug">
                  {d.role} &nbsp;|&nbsp; {d.duration}
                </p>

                {/* Substantive summary */}
                <div className="my-5 p-4 rounded bg-stone-100/80 border-l-[3px] border-[#7A1F1F] font-serif text-sm italic text-stone-800 leading-relaxed">
                  " {d.summary} "
                </div>

                <h4 className="font-display text-xs text-[#7A1F1F] tracking-widest font-black uppercase mb-3">
                  SYSTEM EVIDENCE & ACTION CHRONOGRAM
                </h4>

                {/* Bullet details in narrative form */}
                <ul className="space-y-3.5 mb-6">
                  {d.highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-stone-900 font-serif text-sm md:text-[14.5px] leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-palace-crimson shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Critical Key Metric highlights inside parchment */}
                <div className="p-4 rounded-xl bg-[#5E1414]/5 border border-[#5E1414]/15 flex flex-col gap-1 items-start mb-6">
                  <span className="font-mono text-[9px] text-[#7A1F1F] tracking-widest uppercase font-bold">CRITICAL IMPACT MEASURED</span>
                  <span className="text-stone-900 font-serif text-base font-semibold leading-normal">{d.keyMetric}</span>
                </div>

                {/* External links */}
                {d.link && (
                  <a
                    href={d.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded bg-stone-900 hover:bg-stone-850 text-[#FAF3E0] font-mono text-xs tracking-widest font-black uppercase select-none transition-all shadow-md active:scale-98"
                  >
                    <span>Examine Artifact/Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Corridor quote footer decoration */}
      <div className="w-full text-center mt-12 mb-4 select-none pointer-events-none">
        <p className="font-accent italic text-base text-palace-gold-bright/60">
          "...where I learned to build systems with zero tolerance for packet loss."
        </p>
      </div>
    </section>
  );
};
