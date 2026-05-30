import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Cpu, Terminal, Sparkles, Database, Shield, BookOpen, Layout, Compass } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { LightBeam } from "../palace/LightBeam";

export const SkillsChamber: React.FC = () => {
  const [glowIndex, setGlowIndex] = useState(0);

  // Pedestal cycling glow to give standard museum life
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIndex((prev) => (prev + 1) % 5); // 5 categories now
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    {
      key: "languages",
      title: "Languages",
      icon: <Terminal className="w-4 h-4 text-palace-gold-bright" />,
      skills: RESUME.skills.languages,
      plaqueColor: "border-palace-gold/30 text-palace-gold-bright",
    },
    {
      key: "computerScience",
      title: "Computer Science",
      icon: <Cpu className="w-4 h-4 text-palace-gold" />,
      skills: RESUME.skills.computerScience,
      plaqueColor: "border-palace-gold-deep/30 text-palace-gold",
    },
    {
      key: "aiml",
      title: "AI / ML",
      icon: <Sparkles className="w-4 h-4 text-palace-amber" />,
      skills: RESUME.skills.aiml,
      plaqueColor: "border-palace-amber/30 text-palace-amber",
    },
    {
      key: "frameworksTools",
      title: "Frameworks & Tools",
      icon: <Layout className="w-4 h-4 text-[#FAF3E0]" />,
      skills: RESUME.skills.frameworksTools,
      plaqueColor: "border-palace-gold/20 text-[#FAF3E0]",
    },
    {
      key: "cloudSystems",
      title: "Cloud & Systems",
      icon: <Compass className="w-4 h-4 text-palace-gold" />,
      skills: RESUME.skills.cloudSystems,
      plaqueColor: "border-palace-gold-deep/20 text-palace-gold",
    },
  ];

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-palace-void flex flex-col justify-center items-center overflow-hidden">
      <LightBeam />

      {/* Ceiling Constellations (SVG overlay) */}
      <div className="absolute top-0 inset-x-0 h-48 opacity-[0.25] pointer-events-none select-none z-0">
        <svg className="w-full h-full" viewBox="0 0 1000 200" preserveAspectRatio="none">
          {/* Constellation Lines */}
          <path
            d="M 150,50 L 300,120 L 450,40 L 550,150 L 700,80 L 850,130"
            fill="none"
            stroke="#C9A84C"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            className="animate-[dash_20s_linear_infinite]"
          />
          <path
            d="M 300,120 L 400,90 z M 450,40 L 700,80"
            fill="none"
            stroke="#F0CC6A"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Major Star Nodes */}
          <g>
            <circle cx="150" cy="50" r="4" fill="#C9A84C" className="animate-ping" />
            <circle cx="150" cy="50" r="2" fill="#F0CC6A" />
            <text x="160" y="54" fill="#C9A84C" className="font-mono text-[7px]">C++ CONTEXT</text>

            <circle cx="300" cy="120" r="5" fill="#FAF3E0" />
            <text x="310" y="124" fill="#FAF3E0" className="font-mono text-[7px]">ML ALGORITHMS</text>

            <circle cx="450" cy="40" r="4" fill="#C9A84C" />
            <text x="460" y="44" fill="#C9A84C" className="font-mono text-[7px]">GEE CLUSTERING</text>

            <circle cx="550" cy="150" r="5" fill="#F0CC6A" className="animate-ping" />
            <circle cx="550" cy="150" r="3" fill="#F0CC6A" />
            <text x="560" y="154" fill="#F0CC6A" className="font-mono text-[7px]">U-NET COV</text>

            <circle cx="700" cy="80" r="4" fill="#C9A84C" />
            <text x="710" y="84" fill="#C9A84C" className="font-mono text-[7px]">REACT DOM</text>

            <circle cx="850" cy="130" r="4" fill="#FAF3E0" />
            <text x="860" y="134" fill="#FAF3E0" className="font-mono text-[7px]">SYSTEM SECURITY</text>
          </g>
        </svg>
      </div>

      <RoomTitle
        num={5}
        title="THE SKILLS CHAMBER"
        subtitle="Behold the floating shards of my technical lexicon. Hover over these glowing repositories of knowledge."
      />

      {/* Floating Shards Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl w-full z-20 mt-6">
        {categories.map((cat, colIdx) => {
          const isGlowActive = glowIndex === colIdx;
          return (
            <div
              key={cat.key}
              className={`texture-stone p-6 rounded-2xl border transition-all duration-500 relative flex flex-col justify-between ${
                isGlowActive
                  ? "border-palace-gold bg-palace-stone/90 shadow-[0_15px_40px_rgba(232,146,42,0.15)] -translate-y-1.5"
                  : "border-palace-gold/15 bg-black/40 shadow-xl"
              }`}
            >
              {/* Pedestal Header carved line */}
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-palace-gold-deep/20">
                <div className="p-1.5 bg-palace-void rounded-lg border border-palace-gold/15">
                  {cat.icon}
                </div>
                <h3 className="font-display text-xs text-palace-gold-bright tracking-wider uppercase">
                  {cat.title}
                </h3>
              </div>

              {/* Shard list */}
              <div className="flex flex-wrap gap-2 mb-4">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={skill}
                    className="group relative cursor-crosshair"
                    style={{
                      animation: "crystal-bob 4s infinite ease-in-out",
                      animationDelay: `${sIdx * 250}ms`,
                    }}
                  >
                    {/* Glowing Shard Card */}
                    <div className="px-3 py-1.5 rounded-lg bg-palace-void border border-palace-gold/10 hover:border-palace-gold-bright text-xs font-mono text-[#EFE3C0] hover:text-[#FFFDEB] shadow-sm tracking-wide transition-all duration-300 relative overflow-hidden group-hover:scale-105">
                      {/* Backlight reflection */}
                      <span className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-palace-gold-bright/35 to-transparent" />
                      <span>{skill}</span>
                    </div>

                    {/* Tooltip on Shard Hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-28 text-center p-1.5 bg-black border border-palace-gold rounded text-[9px] text-palace-gold-bright font-mono opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all pointer-events-none z-30 select-none shadow-xl leading-snug">
                      <p className="uppercase tracking-widest font-bold">PROFICIENT</p>
                      <p className="text-palace-cream/50 mt-0.5">Applied in Core Engine</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stone Pedestal Bottom Plinth */}
              <div className="mt-auto pt-3 border-t border-palace-gold-deep/15 flex items-center justify-between text-[10px] font-mono select-none">
                <span className="text-palace-gold/40">PEDESTAL #{colIdx + 1}</span>
                <span className="text-palace-amber font-semibold tracking-widest uppercase flex items-center gap-1">
                  {isGlowActive && <span className="w-1.5 h-1.5 rounded-full bg-palace-amber animate-pulse" />}
                  READY
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
        @keyframes crystal-bob {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </section>
  );
};
