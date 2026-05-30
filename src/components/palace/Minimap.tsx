import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MinimapProps {
  currentRoom: number; // 1 to 8
  onSelectRoom: (roomIndex: number) => void;
}

export const Minimap: React.FC<MinimapProps> = ({
  currentRoom,
  onSelectRoom,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const ROOMS = [
    { num: 1, name: "The Grand Entrance" },
    { num: 2, name: "The Gallery of Works" },
    { num: 3, name: "The Skills Chamber" },
    { num: 4, name: "The Archive Wing" },
    { num: 5, name: "The Education Library" },
    { num: 6, name: "The Hall of Honors" },
    { num: 7, name: "The Contact Chamber" },
    { num: 8, name: "The Reflection Room" },
  ];

  return (
    <div
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 bg-palace-stone/90 backdrop-blur-md border border-palace-gold/20 rounded-2xl p-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-300 flex flex-col items-center gap-4 group"
      style={{
        width: isExpanded ? "210px" : "48px",
      }}
    >
      {/* Small Expand/Collapse arrow */}
      <div className="text-palace-gold/40 group-hover:text-palace-gold-bright transition-colors cursor-pointer self-center">
        {isExpanded ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </div>

      <div className="flex flex-col gap-3.5 w-full">
        {ROOMS.map((r) => {
          const isActive = currentRoom === r.num;
          return (
            <button
              key={r.num}
              onClick={() => onSelectRoom(r.num)}
              className="flex items-center gap-3 text-left w-full focus:outline-none overflow-hidden group/item"
            >
              {/* Highlight Circle / Square Indicator */}
              <div
                className={`w-3 h-3 rounded-sm transition-all duration-300 shrink-0 ${
                  isActive
                    ? "bg-palace-amber rotate-45 scale-125 shadow-[0_0_10px_#2dd4bf]"
                    : "bg-palace-gold/25 group-hover/item:bg-palace-gold"
                }`}
              />

              {/* Explanatory Room Name */}
              <span
                className={`font-accent text-xs leading-none tracking-wide truncate transition-all duration-300 ${
                  isActive
                    ? "text-palace-gold-bright font-semibold translate-x-1"
                    : "text-palace-cream/50 group-hover/item:text-palace-cream"
                }`}
                style={{
                  opacity: isExpanded ? 1 : 0,
                  transform: isExpanded ? "translateX(0)" : "translateX(10px)",
                  transitionDelay: `${r.num * 30}ms`,
                }}
              >
                {r.num}. {r.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
