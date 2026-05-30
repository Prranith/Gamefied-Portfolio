import React from "react";

interface WaxSealProps {
  text?: string;
  className?: string;
  onClick?: () => void;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  text = "PS",
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative flex items-center justify-center w-12 h-12 rounded-full cursor-pointer select-none transition-all duration-300 transform active:scale-95 shadow-md ${className}`}
      style={{
        background: "radial-gradient(circle, #2dd4bf 0%, #0f766e 70%, #042f2e 100%)",
        border: "3px solid #0f766e",
        boxShadow: "inset 0 2px 5px rgba(255,255,255,0.3), 0 4px 10px rgba(0,0,0,0.6)",
      }}
    >
      {/* Cyber circuit dot/port decorations */}
      <div className="absolute -top-1 -left-1 w-3 h-3 rounded-full opacity-80" style={{ backgroundColor: "#0f766e" }} />
      <div className="absolute -bottom-1 -right-1 w-4 h-2.5 rounded-full opacity-70" style={{ backgroundColor: "#0f766e" }} />
      <div className="absolute top-3 -right-1.5 w-2.5 h-4 rounded-full opacity-90" style={{ backgroundColor: "#0f766e" }} />
      
      {/* Pressed Design Inner Circle */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center font-display text-[10px] uppercase tracking-widest text-[#e2fbf7] font-black border border-[#042f2e]/50 pointer-events-none"
        style={{
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.6)",
          textShadow: "1px 1px 2px rgba(0,0,0,0.9)",
        }}
      >
        {text}
      </div>
    </div>
  );
};
