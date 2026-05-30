import React from "react";

interface LightBeamProps {
  className?: string;
}

export const LightBeam: React.FC<LightBeamProps> = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-0 inset-x-0 h-full overflow-hidden pointer-events-none mix-blend-screen z-10 ${className}`}
    >
      <div className="light-cone w-full h-[150%]" />
    </div>
  );
};
