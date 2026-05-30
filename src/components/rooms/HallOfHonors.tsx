import React, { useState } from "react";
import { Award, ShieldAlert, Star, Trophy, Verified, BookOpen } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { LightBeam } from "../palace/LightBeam";

export const HallOfHonors: React.FC = () => {
  const [hoveredCase, setHoveredCase] = useState<string | null>(null);

  // Render flaming torch assembly (CSS-Only)
  const renderTorch = (side: "left" | "right") => {
    return (
      <div className={`absolute top-1/4 z-30 flex flex-col items-center select-none pointer-events-none ${side === "left" ? "left-4 lg:left-12" : "right-4 lg:right-12"}`}>
        {/* Flame */}
        <div className="torch-flame" />
        {/* Glow Halo */}
        <div className="w-16 h-16 bg-[#E8922A]/10 rounded-full absolute -top-4 filter blur-md animate-pulse" />
        {/* Brass Sconce Sockets */}
        <div className="w-2.5 h-6 bg-gradient-to-b from-[#8A6520] to-[#5a4315] border border-[#C9A84C]/30 rounded-b mt-0.5" />
        <div className="w-6 h-1 border-t border-[#C9A84C]/50 bg-[#1A1008]" />
      </div>
    );
  };

  const getTrophyIcon = (id: string) => {
    switch(id) {
      case "lc-guardian":
        return <Star className="w-6 h-6 text-palace-gold-bright animate-spin" style={{ animationDuration: "15s" }} />;
      case "epitome":
        return <Trophy className="w-6 h-6 text-palace-gold" />;
      default:
        return <Award className="w-6 h-6 text-palace-amber" />;
    }
  };

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-[#0F0C05] flex flex-col justify-center items-center overflow-hidden">
      <LightBeam />

      {/* Flanking Ornate Torches */}
      {renderTorch("left")}
      {renderTorch("right")}

      <RoomTitle
        num={7}
        title="THE ACHIEVEMENTS HALL"
        subtitle="Step forward onto the gold pedestals of our Honors gallery. These accolades have been verified under shining spotlights."
      />

      {/* Ceiling Motto Banner - Ornate gold crest label */}
      <div className="max-w-4xl w-full text-center mb-10 select-none pointer-events-none z-20">
        <div className="border-t border-b border-[#C9A84C]/45 py-4 px-6 bg-[#150E0A]/60 backdrop-blur-md">
          <h4 className="font-display text-xs md:text-sm text-palace-gold-bright tracking-[0.25em] uppercase font-bold leading-normal">
            RECOGNITION & DISTINCTION
          </h4>
        </div>
      </div>

      {/* 2x2 Glass Display Case Symmetrical Grid */}
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 z-20 mt-4 relative">
        {RESUME.achievements.map((ach) => {
          const isHovered = hoveredCase === ach.id;
          return (
            <div
              key={ach.id}
              className="relative transition-all duration-300"
              onMouseEnter={() => setHoveredCase(ach.id)}
              onMouseLeave={() => setHoveredCase(null)}
            >
              {/* Symmetrical Spotlight Beam pointing from ceiling */}
              <div
                className={`absolute top-[-250px] left-1/2 -translate-x-1/2 w-48 h-[280px] bg-gradient-to-b from-[#E8922A]/8 to-transparent pointer-events-none mix-blend-screen transition-opacity duration-500 rounded-b-full filter blur-xl ${
                  isHovered ? "opacity-100" : "opacity-35"
                }`}
              />

              {/* Glass Display Case Frame */}
              <div 
                className={`relative p-0.5 rounded transition-all duration-300 ${
                  isHovered 
                    ? "bg-[#C9A84C] shadow-[0_0_25px_rgba(201,168,76,0.3)] scale-[1.01]" 
                    : "bg-[#8A6520]/40 shadow-2xl"
                }`}
              >
                {/* Gold Header Bar with achievement name in Cinzel */}
                <div className="bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep px-4 py-2 text-center rounded-t border-b border-[#FAF3E0]/15">
                  <h4 className="font-display text-[11px] text-[#0A0705] font-black uppercase tracking-[0.16em]">
                    {ach.title}
                  </h4>
                </div>

                {/* Deep Glass Body (rgba(30,20,10,0.95)) with gold inner glow */}
                <div 
                  className="p-6 flex flex-col justify-between h-64 select-none relative rounded-b"
                  style={{
                    background: "rgba(30, 20, 10, 0.94)",
                    boxShadow: "inset 0 0 16px rgba(201, 168, 76, 0.12)"
                  }}
                >
                  <div className="flex items-start justify-between border-b border-[#C9A84C]/15 pb-4">
                    {/* Unique Trophy Icon placeholder */}
                    <div className="w-12 h-12 rounded-full bg-black/60 border border-[#C9A84C]/35 flex items-center justify-center shadow-lg">
                      {getTrophyIcon(ach.id)}
                    </div>

                    <div className="text-right">
                      <span className="font-accent text-[9px] text-palace-gold-bright tracking-widest uppercase font-bold block">
                        Awarded By
                      </span>
                      <span className="font-accent text-xs text-[#FAF3E0] font-bold tracking-wide">
                        {ach.organisation}
                      </span>
                    </div>
                  </div>

                  {/* Title and stats layout */}
                  <div className="mt-4">
                    {ach.metric && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#C9A84C]/10 border border-[#C9A84C]/25 rounded text-xs font-serif italic text-[#FAF3E0]">
                        <Verified className="w-3.5 h-3.5 text-palace-gold-bright shrink-0" />
                        <span>{ach.metric}</span>
                      </div>
                    )}
                  </div>

                  {/* Description in EB Garamond Italic */}
                  <p className="font-serif text-[14px] leading-relaxed text-[#FAF3E0]/80 italic mt-3 line-clamp-3">
                    "{ach.description}"
                  </p>

                  <div className="mt-5 pt-3 border-t border-[#C9A84C]/15 flex items-center justify-between text-[11px] font-accent select-none">
                    <span className="text-palace-gold/45 tracking-widest font-black uppercase">Honor Pedestal</span>
                    {ach.link && (
                      <a
                        href={ach.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-palace-gold-bright hover:text-[#FAF3E0] flex items-center gap-0.5 pointer-events-auto transition-colors font-bold uppercase tracking-[0.1em]"
                      >
                        <span>Verify Seal</span>
                        <span>[→]</span>
                      </a>
                    )}
                  </div>

                </div>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
};
