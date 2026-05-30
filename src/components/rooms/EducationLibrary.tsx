import React from "react";
import { GraduationCap, Compass } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { GoldFrame } from "../palace/GoldFrame";
import { LightBeam } from "../palace/LightBeam";

export const EducationLibrary: React.FC = () => {
  const edu = RESUME.education[0];

  // Customized vertically stacked leather book spines on the right shelf side
  const bookSpines = [
    { title: "Operating Systems", color: "from-[#4A1111] to-[#2B0A0A]", border: "border-[#6B1B1B]" },
    { title: "Data Structures", color: "from-[#11244A] to-[#0A152B]", border: "border-[#1B366B]" },
    { title: "Algorithms Design", color: "from-[#4A3C11] to-[#2B230A]", border: "border-[#6B571B]" },
    { title: "Machine Learning", color: "from-[#114A2B] to-[#0A2B19]", border: "border-[#1B6B40]" },
    { title: "Software Architectures", color: "from-[#2E1A47] to-[#1D102D]", border: "border-[#4A2C6B]" },
    { title: "Systems Cybersecurity", color: "from-[#4A112E] to-[#2B0A1B]", border: "border-[#6B1B46]" }
  ];

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-[#0F0A06] flex flex-col justify-center items-center overflow-hidden">
      {/* Light cone from above (candlelit library vibe) */}
      <LightBeam />

      <RoomTitle
        num={2}
        title="THE EDUCATION LIBRARY"
        subtitle="The bedrock of systems discipline. Within these mahogany study tables are preserved the transcripts of Prranith's academic growth."
      />

      {/* Featured Quote above the study area */}
      <div className="max-w-4xl w-full text-center mb-8 select-none pointer-events-none z-20">
        <p className="font-sub text-base text-palace-gold-bright italic leading-relaxed filter drop-shadow">
          "The seeds of system resilience are sown in the study of execution states, memory grids, and core computation."
        </p>
        <div className="w-16 h-[1.5px] bg-palace-gold mx-auto mt-2.5 opacity-50" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 z-20 relative">
        
        {/* Left Column: Spherical Brass Globe */}
        <div className="md:col-span-3 flex flex-col items-center justify-center p-6 rounded-xl border border-palace-gold/20 bg-[#1C1510]/85 shadow-2xl relative">
          {/* Ambient Wood-Panel/Glow Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-b from-palace-gold/5 via-transparent to-transparent pointer-events-none rounded-xl" />
          
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Spinning Golden Globe with Dark Spherical Gradient */}
            <div 
              className="absolute w-[110px] h-[110px] rounded-full"
              style={{
                background: "radial-gradient(circle at 35% 35%, #1F2840 0%, #0D111A 70%, #05060A 100%)",
                boxShadow: "inset -5px -5px 15px rgba(0,0,0,0.8), inset 5px 5px 15px rgba(201,168,76,0.12), 0 0 10px rgba(0,0,0,0.5)"
              }}
            />
            {/* Overlay Grid lines / meridians */}
            <svg
              className="absolute w-[110px] h-[110px] text-palace-gold/30 animate-[spin_12s_linear_infinite]"
              viewBox="0 0 100 100"
              style={{ transformOrigin: "center center" }}
            >
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path
                d="M 2,50 A 48,48 0 0,0 98,50 Z M 2,50 A 48,15 0 0,0 98,50 Z M 2,50 A 48,30 0 0,0 98,50 Z M 2,50 A 15,48 0 0,0 95,50 Z M 2,50 A 30,48 0 0,0 95,50 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-palace-gold-bright/80 animate-pulse">
              <Compass className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-5 text-center font-accent text-[11px] tracking-[0.15em] text-palace-gold font-bold uppercase">
            <span>Geospatial Horizons</span>
          </div>
        </div>

        {/* Center Column: Framed parchment certificate */}
        <div className="md:col-span-6">
          <GoldFrame glow className="h-full">
            <div 
              className="h-full p-6 md:p-8 flex flex-col justify-between select-none relative"
              style={{
                background: "radial-gradient(ellipse at 50% 50%, #FAF3E0 0%, #EFE3C0 70%, #E8D8A8 100%)",
                color: "#2B1A0A"
              }}
            >
              
              {/* Official Red Wax Stamp Crest in Corner */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full border-2 border-[#5E1414] bg-gradient-to-br from-[#9A2E2E] to-[#5E1414] flex items-center justify-center shadow-lg transform rotate-12 opacity-85">
                <span className="font-display text-[9px] font-black text-[#FAF3E0] tracking-[0.2em]">OFFICIAL</span>
              </div>

              {/* Crest Logo Top */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full border border-[#2B1A0A]/20 flex items-center justify-center p-1 bg-[#2B1A0A]/5">
                  <GraduationCap className="w-7 h-7 text-[#2B1A0A]/80" />
                </div>
              </div>

              {/* Certificate content - strictly EB Garamond / Playfair Display */}
              <div className="text-center font-serif">
                <span className="font-accent text-[11px] tracking-[0.2em] text-[#7A1F1F] font-bold block mb-1">
                  OFFICIAL INSTITUTION RECORD
                </span>
                
                <h3 className="font-sub text-base md:text-xl text-[#2B1A0A] font-bold leading-snug uppercase tracking-wide px-2">
                  Keshav Memorial Institute of Technology
                </h3>
                
                <p className="font-serif text-[13px] italic text-[#7A1F1F] mt-1 font-semibold">
                  Affiliated with Jawaharlal Nehru Technological University, Hyderabad
                </p>

                <div className="w-20 h-[0.75px] bg-[#7A1F1F]/30 mx-auto my-3.5" />

                <p className="font-serif text-base md:text-[17px] text-stone-900 leading-relaxed font-semibold">
                  {edu.degree}
                </p>
                <p className="font-accent text-xs text-stone-750 font-bold mt-1 uppercase tracking-widest">
                  Class of {edu.duration}
                </p>

                {/* Score badge in classical border */}
                <div className="inline-block mt-4 px-4 py-1.5 border border-[#2B1A0A]/25 text-stone-900 font-accent text-xs font-black uppercase tracking-[0.15em] bg-[#2B1A0A]/5 rounded-sm">
                  CUMULATIVE GPA: 8.5 / 10.0
                </div>
              </div>

              {/* Courses list dressed up with gold tags */}
              <div className="mt-8 border-t border-[#2B1A0A]/15 pt-5 text-left">
                <span className="font-accent text-[10px] text-[#7A1F1F] tracking-[0.16em] uppercase font-bold block mb-3">
                  Curriculum of Core Topics
                </span>
                <div className="flex flex-wrap gap-2">
                  {edu.courses.map((course) => (
                    <span
                      key={course}
                      className="text-[12px] font-serif leading-none italic px-3 py-1.5 rounded-full border"
                      style={{
                        background: "rgba(201,168,76,0.08)",
                        border: "1px solid rgba(201,168,76,0.35)",
                        color: "#4A3211",
                      }}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </GoldFrame>
        </div>

        {/* Right Column: Book-Spine Mahogany Wall Shelf decoration */}
        <div className="md:col-span-3 flex flex-col justify-between p-5 rounded-xl border border-palace-gold/20 bg-[#1C1510] shadow-2xl relative overflow-hidden texture-dark-wood">
          
          {/* Header Plaque */}
          <div className="text-center border border-palace-gold-deep/20 p-2 rounded bg-black/45 mb-4 relative z-10">
            <h4 className="font-display text-[9.5px] tracking-[0.15em] text-palace-gold uppercase">Library Index</h4>
            <span className="font-accent text-[8px] text-palace-gold-bright/60 uppercase tracking-widest mt-0.5 block font-bold">Mahogany Archive</span>
          </div>

          {/* Book Spines representing topics - stacked vertically */}
          <div className="flex flex-col gap-1.5 justify-center py-2 relative z-10">
            {bookSpines.map((book) => (
              <div
                key={book.title}
                className={`w-full h-8 px-3 rounded-sm border-l-4 hover:translate-x-1.5 transition-all cursor-pointer relative group flex items-center justify-between text-palace-cream select-none bg-gradient-to-r shadow-md font-accent text-xs tracking-wide pointer-events-auto ${book.color} ${book.border}`}
              >
                {/* Horizontal Title block in book shelf */}
                <span className="font-medium text-[11px] text-palace-cream/90 truncate">
                  {book.title}
                </span>
                <span className="text-[9px] text-palace-gold/60 shrink-0 select-none">Vol. I</span>

                {/* Shifting tooltips */}
                <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 p-2 bg-black border border-palace-gold rounded text-[10px] text-palace-gold-bright font-serif italic opacity-0 group-hover:opacity-100 select-none pointer-events-none whitespace-nowrap z-30 shadow-xl">
                  {book.title} -- Mastered
                </div>
              </div>
            ))}
          </div>

          {/* Plinth footer of bookshelf */}
          <div className="w-full h-2 bg-[#2D1B13] border-t border-palace-gold-deep/20 z-10 -mt-1 shadow-md rounded-b mr-[-1px]" />
        </div>

      </div>
    </section>
  );
};
