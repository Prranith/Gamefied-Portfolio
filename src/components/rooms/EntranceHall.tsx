import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Sparkles, Volume2 } from "lucide-react";
import { RESUME } from "../../data";

interface EntranceHallProps {
  onEnterPalace: () => void;
}

export const EntranceHall: React.FC<EntranceHallProps> = ({ onEnterPalace }) => {
  const [gatesOpened, setGatesOpened] = useState(false);
  const [cinematicBars, setCinematicBars] = useState(true);

  useEffect(() => {
    // Fade out cinematic letterbox bars after some time
    const timer = setTimeout(() => {
      setCinematicBars(false);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenGates = () => {
    setGatesOpened(true);
    setTimeout(() => {
      onEnterPalace();
    }, 1800);
  };

  return (
    <section className="relative min-height-screen h-screen w-full bg-palace-void overflow-hidden flex flex-col justify-between items-center px-6 py-8">
      {/* Cinematic Letterbox Bars */}
      <AnimatePresence>
        {cinematicBars && (
          <>
            <motion.div
              initial={{ height: "12vh" }}
              animate={{ height: "8vh" }}
              exit={{ height: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="fixed top-0 inset-x-0 bg-black z-50 flex items-center justify-center pointer-events-none"
            >
              <span className="font-accent text-[11px] tracking-[0.3em] text-palace-gold/60 uppercase font-bold">CINEMATIC PRELUDE</span>
            </motion.div>
            <motion.div
              initial={{ height: "12vh" }}
              animate={{ height: "8vh" }}
              exit={{ height: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="fixed bottom-0 inset-x-0 bg-black z-50 flex items-center justify-center pointer-events-none"
            >
              <span className="font-accent text-[11px] tracking-[0.3em] text-palace-gold/60 uppercase font-bold">THE MEMORY PALACE</span>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Background Columns Parallax & Glimmering Gold Ceilings */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Sky / Golden Glimmer at Ceiling */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-palace-gold-deep/20 via-palace-gold/5 to-transparent filter blur-md" />
        
        {/* Left Column Rows */}
        <div className="absolute left-12 inset-y-0 w-8 md:w-16 bg-gradient-to-r from-palace-stone/80 to-[#100A06]/90 border-r border-palace-gold/10 hidden md:block" />
        <div className="absolute left-32 inset-y-0 w-6 md:w-12 bg-gradient-to-r from-palace-stone/50 to-[#100A06]/80 border-r border-palace-gold/5 opacity-40 hidden md:block" />
        
        {/* Right Column Rows */}
        <div className="absolute right-12 inset-y-0 w-8 md:w-16 bg-gradient-to-l from-palace-stone/80 to-[#100A06]/90 border-l border-palace-gold/10 hidden md:block" />
        <div className="absolute right-32 inset-y-0 w-6 md:w-12 bg-gradient-to-l from-[#251A10]/50 to-[#100A06]/80 border-l border-palace-gold/5 opacity-40 hidden md:block" />
      </div>

      {/* Decorative Golden Arch Overhead */}
      <div className="absolute top-[8%] flex flex-col items-center pointer-events-none select-none z-20">
        <div className="w-16 h-16 border-t-2 border-x-2 border-palace-gold-bright/35 rounded-t-full relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-palace-gold-bright animate-pulse">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
        <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-palace-gold-bright/50 to-transparent -mt-1" />
      </div>

      {/* Center Palace Gates */}
      <div className="absolute inset-x-0 bottom-0 top-[15%] flex z-30 pointer-events-none">
        
        {/* Left Gate Leaf */}
        <motion.div
          animate={{ x: gatesOpened ? "-100%" : "0%" }}
          transition={{ duration: 1.8, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-gradient-to-r from-palace-void via-palace-stone to-palace-wall border-r border-palace-gold/30 flex justify-end items-center relative pointer-events-auto"
          style={{ boxShadow: "10px 0 30px rgba(0,0,0,0.8)" }}
        >
          {/* Left Door Details */}
          <div className="w-full h-full absolute inset-0 bg-repeating-linear-gradient opacity-10 pointer-events-none" style={{ background: "repeating-linear-gradient(45deg, #000, #000 10px, transparent 10px, transparent 20px)" }} />
          
          {/* Gold Crest Frame (left half) */}
          <div className="w-32 h-64 border-y border-l border-palace-gold-bright/30 rounded-l-full mr-[-1px] relative flex items-center justify-end pr-4">
            <div className="text-right">
              <span className="font-display text-4xl text-palace-gold font-light block">M</span>
              <span className="font-accent text-[11px] text-palace-gold-bright/70 tracking-[0.15em] font-bold">SACRED</span>
            </div>
          </div>
        </motion.div>

        {/* Right Gate Leaf */}
        <motion.div
          animate={{ x: gatesOpened ? "100%" : "0%" }}
          transition={{ duration: 1.8, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-gradient-to-l from-palace-void via-palace-stone to-palace-wall border-l border-palace-gold/30 flex justify-start items-center relative pointer-events-auto"
          style={{ boxShadow: "-10px 0 30px rgba(0,0,0,0.8)" }}
        >
          {/* Right Door Details */}
          <div className="w-full h-full absolute inset-0 bg-repeating-linear-gradient opacity-10 pointer-events-none" style={{ background: "repeating-linear-gradient(-45deg, #000, #000 10px, transparent 10px, transparent 20px)" }} />
          
          {/* Gold Crest Frame (right half) */}
          <div className="w-32 h-64 border-y border-r border-palace-gold-bright/30 rounded-r-full ml-[-1px] relative flex items-center pl-4">
            <div>
              <span className="font-display text-4xl text-palace-gold font-light block">P</span>
              <span className="font-accent text-[11px] text-palace-gold-bright/70 tracking-[0.15em] font-bold">PALACE</span>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Core Showcase (Fades in behind gates) */}
      <div className="my-auto max-w-4xl text-center flex flex-col justify-center items-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: gatesOpened ? 0 : 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Title Card */}
          <span className="font-accent text-xs tracking-[0.3em] text-palace-gold-bright font-bold animate-pulse mb-3 uppercase">
            A Cinematic Digital Museum
          </span>
          <h1 className="font-display text-4xl md:text-7xl font-bold text-palace-cream tracking-[0.12em] filter drop-shadow-xl select-none leading-none">
            {RESUME.personal.name}
          </h1>
          <div className="h-[1.5px] w-48 bg-gradient-to-r from-transparent via-palace-gold to-transparent my-6" />
          
          {/* Dynamic Identity Subtitles */}
          <p className="font-sub text-lg md:text-2xl text-palace-gold font-medium tracking-wide">
            {RESUME.personal.title}
          </p>
          <p className="font-serif text-sm md:text-base italic text-palace-cream/80 max-w-xl leading-relaxed mt-2">
            "{RESUME.personal.tagline}"
          </p>

          {/* Gate opener prompt */}
          <button
            onClick={handleOpenGates}
            className="mt-10 px-8 py-3.5 rounded border border-palace-gold-bright hover:border-white text-palace-gold-bright hover:text-[#FAF3E0] hover:bg-palace-crimson/20 shadow-md backdrop-blur-sm tracking-[0.2em] font-display text-xs font-semibold cursor-pointer active:scale-95 transition-all outline-none"
            style={{ textShadow: "0 1px 4px rgba(0,0,0,0.4)" }}
          >
            ENTER THE PALACE
          </button>
        </motion.div>

        {/* Revealed Background content preview once gates crack open */}
        {gatesOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h2 className="font-display text-xl tracking-[0.2em] text-palace-gold-bright mb-1 animate-pulse uppercase">
              Now Navigating
            </h2>
            <p className="font-serif text-[#FAF3E0] max-w-lg italic text-lg text-center leading-relaxed">
              "The doors have parted. Proceed into the Projects Hall, where Prranith's systems code still hums on the walls."
            </p>
          </motion.div>
        )}
      </div>

      {/* Footer Area with Sound Waveform hint */}
      <div className="w-full flex items-center justify-between px-4 z-20 text-palace-gold/45 selection:bg-transparent">
        <div className="flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-palace-amber animate-bounce" />
          <div className="flex gap-0.5 items-center">
            {/* Visual sound oscillations */}
            <span className="w-[2px] h-3 bg-palace-amber animate-pulse rounded" />
            <span className="w-[2px] h-5 bg-palace-gold-bright animate-pulse rounded" style={{ animationDelay: "100ms" }} />
            <span className="w-[2px] h-2 bg-palace-amber animate-pulse rounded" style={{ animationDelay: "200ms" }} />
            <span className="w-[2px] h-4 bg-palace-gold animate-pulse rounded" style={{ animationDelay: "300ms" }} />
            <span className="w-[2px] h-1.5 bg-palace-gold-deep animate-pulse rounded" style={{ animationDelay: "400ms" }} />
          </div>
          <span className="font-accent text-[11px] tracking-wider uppercase text-palace-gold/60 font-bold">Ambient Shimmer Active</span>
        </div>

        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 opacity-60 cursor-pointer"
          onClick={handleOpenGates}
        >
          <span className="font-accent text-[11px] tracking-widest uppercase text-palace-gold-bright font-bold">Scroll Down</span>
          <ChevronDown className="w-4 h-4 text-palace-gold-bright" />
        </motion.div>
      </div>
    </section>
  );
};
