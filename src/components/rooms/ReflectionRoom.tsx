import React from "react";
import { ChevronUp, Eye, Sparkles } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { LightBeam } from "../palace/LightBeam";

interface ReflectionRoomProps {
  onScrollToTop: () => void;
}

export const ReflectionRoom: React.FC<ReflectionRoomProps> = ({ onScrollToTop }) => {
  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-palace-void flex flex-col justify-between items-center overflow-hidden h-screen text-center">
      <LightBeam />

      {/* Starfield / Constellation background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-40">
        <div className="absolute top-[20%] left-[10%] w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute top-[40%] left-[80%] w-1 h-1 bg-palace-gold-bright rounded-full animate-pulse" style={{ animationDuration: "5s" }} />
        <div className="absolute top-[75%] left-[25%] w-0.5 h-0.5 bg-white rounded-full animate-ping" style={{ animationDuration: "4s" }} />
        <div className="absolute top-[15%] right-[20%] w-1 h-1 bg-palace-amber rounded-full animate-pulse" style={{ animationDuration: "6s" }} />
      </div>

      <RoomTitle
        num={9}
        title="THE REFLECTION SANCTUARY"
        subtitle="Step out onto the celestial terrace. Let us wrap the journey and gaze upon the digital stars."
      />

      {/* Main Philosophy Card */}
      <div className="my-auto max-w-3xl z-20 flex flex-col items-center">
        
        {/* Floating golden abstract fortress representation representing palace perspective layout */}
        <div className="mb-10 relative w-48 h-32 flex items-center justify-center pointer-events-none select-none border border-palace-gold/10 rounded-2xl bg-black/30 p-4">
          {/* Neon wire-frame outline */}
          <div className="absolute inset-2 border border-palace-gold-deep/20 rounded-md rotate-6 animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-4 border border-palace-gold-bright/15 rounded-md -rotate-6 animate-[spin_10s_linear_infinite]" />
          <div className="text-palace-gold-bright">
            <Sparkles className="w-8 h-8 text-palace-gold animate-bounce" />
          </div>
        </div>

        <p className="font-sub text-xl md:text-3xl text-palace-cream font-medium tracking-wide max-w-2xl leading-relaxed">
          "Our platforms must protect and serve; my architectures stand at the crossing of system robustness and intelligence."
        </p>

        <div className="my-6 w-16 h-[2px] bg-gradient-to-r from-transparent via-palace-gold to-transparent" />

        <h3 className="font-display text-sm md:text-lg text-palace-gold-bright uppercase tracking-[0.25em] font-bold">
          The palace remembers. And now, so do you.
        </h3>

        {/* Primary CTA: Return to Entrance */}
        <button
          onClick={onScrollToTop}
          className="mt-10 px-8 py-3.5 rounded border border-palace-gold-bright bg-palace-stone hover:bg-palace-crimson/20 hover:border-white text-palace-gold-bright hover:text-[#FAF3E0] tracking-[0.18em] font-display text-xs font-semibold cursor-pointer items-center gap-2 inline-flex transition-all active:scale-95 shadow-xl select-none uppercase"
        >
          <ChevronUp className="w-4 h-4 text-palace-gold-bright animate-bounce" />
          <span>Return to Entrance</span>
        </button>
      </div>

      {/* Small credit foot note */}
      <div className="z-20 text-[9px] font-mono text-palace-gold/30 tracking-[0.15em] select-none pointer-events-none uppercase">
        <span>© 2026 PRRANITH SWARGAM. CRAFTED TO ENDURE.</span>
      </div>
    </section>
  );
};
