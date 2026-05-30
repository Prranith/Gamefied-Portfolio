import React from "react";

interface RoomTitleProps {
  num: number;
  title: string;
  subtitle: string;
}

export const RoomTitle: React.FC<RoomTitleProps> = ({ num, title, subtitle }) => {
  return (
    <div className="flex flex-col items-center text-center my-8 select-none">
      <span className="font-accent text-[11px] tracking-[0.25em] text-palace-gold-bright uppercase font-bold">
        -- Act {num} --
      </span>
      <h2
        className="font-display text-2xl md:text-4xl text-palace-gold-bright font-medium tracking-widest my-2.5 uppercase filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
        style={{
          background: "linear-gradient(135deg, #FAF3E0 15%, #F0CC6A 50%, #C9A84C 85%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </h2>
      <p className="font-serif text-sm md:text-[15px] italic text-palace-cream/80 max-w-xl leading-relaxed">
        "{subtitle}"
      </p>
      <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-palace-gold/30 to-transparent mt-4" />
    </div>
  );
};
