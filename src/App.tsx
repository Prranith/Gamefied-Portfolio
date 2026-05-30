import React, { useState, useEffect } from "react";
import { PalaceGame } from "./components/palace/PalaceGame";
import { Sparkles, Shield, Trophy } from "lucide-react";

export default function App() {
  const [currentRoom, setCurrentRoom] = useState<number>(1);
  const [showIntroModal, setShowIntroModal] = useState<boolean>(true);



  return (
    <div className="relative w-full h-screen bg-palace-void overflow-hidden text-palace-cream font-serif no-scrollbar">
      {/* 3D CORE WALKER CANVAS SCREEN CONTAINER */}
      <PalaceGame 
        currentRoom={currentRoom} 
        onRoomChange={(idx) => {
          if (idx !== currentRoom) {
            setCurrentRoom(idx);
          }
        }} 
      />

      {/* --- RECRUITER WELCOME PRELUDE INSTRUCTION DIALOG --- */}
      {showIntroModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md transition-all">
          <div className="bg-[#1C1510] border-2 border-palace-gold/35 p-10 md:p-12 max-w-xl w-full rounded-md text-center shadow-[0_25px_60px_rgba(0,0,0,0.95)] m-4 select-text font-serif relative overflow-hidden">
            {/* Subtle top shimmer glow */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-transparent via-palace-gold-bright to-transparent animate-pulse" />

            {/* Top Emblem visual marker */}
            <div className="w-18 h-18 rounded-full border-2 border-palace-gold flex items-center justify-center mx-auto mb-5 bg-gradient-to-r from-palace-gold-deep via-palace-gold to-palace-gold-deep shadow">
              <Sparkles className="w-8 h-8 text-stone-900 animate-pulse" />
            </div>

            <p className="font-accent text-[11.5px] tracking-[0.28em] text-palace-gold-bright uppercase font-black mb-2 select-none">
              PRRANITH SWARGAM • SPATIAL PORTFOLIO
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-[#FAF3E0] tracking-[0.1em] uppercase leading-none font-extrabold pb-4 border-b border-white/5 gold-shimmer-text">
              THE 3D MEMORY PALACE
            </h2>

            <div className="py-7 text-center space-y-6 text-[#FAF3E0]/90 select-text">
              <p className="text-[15.5px] md:text-[17px] leading-relaxed italic text-palace-cream font-medium">
                "Step into an immersive, real-time gamified traversal showcasing the engineering milestones, cybersecurity research, and academic achievements of Prranith Swargam."
              </p>

              {/* Symmetrical divider line */}
              <div className="h-[1.5px] w-36 bg-gradient-to-r from-transparent via-palace-gold to-transparent mx-auto" />

              <p className="text-[13.5px] md:text-[14.5px] leading-relaxed text-[#FAF3E0]/70 font-sans tracking-wide max-w-md mx-auto">
                Navigate your avatar through dedicated 3D chambers exhibiting high-performance C++ server telemetry monitors, Sentinel-2 agricultural deep learning models, national hackathon trophies, and interactive database records.
              </p>
            </div>

            <button 
              onClick={() => setShowIntroModal(false)}
              className="w-full bg-[#7A1F1F] hover:bg-white hover:text-stone-950 text-[#FAF3E0] py-4.5 px-8 text-[12.5px] tracking-[0.28em] font-display font-black uppercase border border-white/10 rounded-sm cursor-pointer select-none transition-all focus:outline-none shadow-md transform active:scale-95 hover:scale-[1.01]"
            >
              EXPLORE THE MEMORY PALACE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
