import React from "react";

interface GoldFrameProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}

export const GoldFrame: React.FC<GoldFrameProps> = ({
  children,
  className = "",
  glow = false,
}) => {
  return (
    <div
      className={`relative p-1 bg-gradient-to-br from-palace-gold-deep via-palace-gold to-palace-gold-bright rounded-sm border border-palace-gold-bright/30 shadow-2xl transition-all duration-300 ${
        glow ? "shadow-[0_0_20px_rgba(240,204,106,0.35)]" : "shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
      } ${className}`}
    >
      {/* Ornate Inner Border */}
      <div className="absolute inset-2 border border-palace-gold-deep/20 pointer-events-none rounded-sm" />
      
      {/* Corner Ornaments */}
      <div className="absolute top-0.5 left-0.5 w-3 h-3 border-t-2 border-l-2 border-palace-gold-bright pointer-events-none" />
      <div className="absolute top-0.5 right-0.5 w-3 h-3 border-t-2 border-r-2 border-palace-gold-bright pointer-events-none" />
      <div className="absolute bottom-0.5 left-0.5 w-3 h-3 border-b-2 border-l-2 border-palace-gold-bright pointer-events-none" />
      <div className="absolute bottom-0.5 right-0.5 w-3 h-3 border-b-2 border-r-2 border-palace-gold-bright pointer-events-none" />

      {/* Frame Content Wrapper */}
      <div className="relative bg-palace-stone/95 text-palace-cream rounded-sm overflow-hidden h-full">
        {children}
      </div>
    </div>
  );
};
