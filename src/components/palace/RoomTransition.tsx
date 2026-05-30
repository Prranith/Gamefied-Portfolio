import React from "react";

export const RoomTransition: React.FC = () => {
  return (
    <div 
      className="relative overflow-hidden flex items-center justify-center pointer-events-none"
      style={{
        height: '20vh',
        background: 'linear-gradient(to bottom, var(--color-palace-stone), var(--color-palace-void), var(--color-palace-stone))',
      }}
    >
      {/* Ornamental Divider */}
      <svg width="240" height="24" viewBox="0 0 240 24" fill="none" className="opacity-60">
        <line x1="0" y1="12" x2="90" y2="12" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3,3" />
        <polygon points="110,6 120,18 130,6" fill="none" stroke="#C9A84C" strokeWidth="0.75" />
        <circle cx="120" cy="12" r="2" fill="#F0CC6A" />
        <line x1="150" y1="12" x2="240" y2="12" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3,3" />
      </svg>
    </div>
  );
};
