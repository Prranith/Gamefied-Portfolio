import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Folder, ArrowUpRight, Github, Code, Sparkles } from "lucide-react";
import { RESUME } from "../../data";
import { GoldFrame } from "../palace/GoldFrame";
import { RoomTitle } from "../ui/RoomTitle";
import { LightBeam } from "../palace/LightBeam";

export const GalleryRoom: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  // Custom visual abstract CSS graphics matching matching each project
  const renderCSSPainting = (id: string) => {
    switch (id) {
      case "med-discovery":
        return (
          <div className="absolute inset-0 bg-stone-950 flex items-center justify-center overflow-hidden">
            {/* CT Scan grids */}
            <div className="absolute inset-0 border border-emerald-950/20 grid grid-cols-6 grid-rows-6" />
            {/* Glowing red pulse (tumor area) */}
            <div className="w-24 h-24 rounded-full border border-red-500/30 bg-red-950/20 flex items-center justify-center relative animate-pulse">
              <div className="w-10 h-10 rounded-full bg-red-600/45 filter blur-[2px]" />
              <div className="absolute top-2 left-4 text-[7px] font-mono text-red-400">LESION: 92% CONF</div>
            </div>
            {/* DNA double-helix spiral decoration */}
            <div className="absolute bottom-2 left-2 text-[8px] font-mono text-[#FAF3E0]/40 flex flex-col uppercase">
              <span>SMILES MASKING</span>
              <span>-60% screening</span>
            </div>
            <div className="absolute top-2 right-2 flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-[7px] font-mono text-emerald-400">ALPHAFOLD INT</span>
            </div>
          </div>
        );
      case "paddy-gee":
        return (
          <div className="absolute inset-0 bg-[#0E1510] flex items-center justify-center overflow-hidden">
            {/* Satellite path orbits */}
            <div className="absolute w-[200px] h-[200px] rounded-full border border-emerald-500/10 -rotate-12" />
            <div className="absolute w-[140px] h-[140px] rounded-full border border-emerald-500/15 rotate-45" />
            {/* Emerald segmented fields */}
            <div className="grid grid-cols-4 grid-rows-4 w-32 h-32 border border-emerald-500/30 rotate-12 opacity-80">
              <div className="bg-emerald-950/40 border border-emerald-900/30" />
              <div className="bg-emerald-900/70 border border-emerald-900/30" />
              <div className="bg-emerald-800/60 border border-emerald-900/30" />
              <div className="bg-emerald-950/50 border border-emerald-900/30" />
              <div className="bg-emerald-900/50 border border-emerald-900/30" />
              <div className="bg-emerald-800/80 border border-emerald-900/30" />
              <div className="bg-emerald-950/50 border border-emerald-900/30" />
              <div className="bg-emerald-900/35 border border-emerald-900/30" />
              {/* Other segments with a bright green overlay representing segmentation */}
              <div className="bg-green-500/40 border border-emerald-900/30 col-span-2 row-span-2" />
            </div>
            {/* Legend info */}
            <div className="absolute top-2 left-2 text-[8px] font-mono text-emerald-400 uppercase tracking-widest">
              Sentinel-2 U-Net
            </div>
          </div>
        );
      case "ai-farming":
        return (
          <div className="absolute inset-0 bg-[#16120F] flex items-center justify-center overflow-hidden">
            {/* Sun rays over hills */}
            <div className="absolute w-36 h-36 rounded-full bg-palace-amber/10 blur-xl top-[-20px] left-[-20px]" />
            {/* Visual fields mapping */}
            <div className="absolute bottom-0 inset-x-0 h-16 bg-[#2B241E] flex justify-around">
              <div className="w-4 h-full bg-gradient-to-t from-emerald-950 to-transparent transform skew-x-12" />
              <div className="w-6 h-full bg-gradient-to-t from-emerald-950 to-transparent transform -skew-x-12" />
              <div className="w-5 h-full bg-gradient-to-t from-emerald-900 to-transparent transform skew-x-6" />
            </div>
            {/* Data nodes */}
            <div className="absolute top-4 right-4 flex flex-col items-end text-[7px] font-mono text-palace-amber">
              <span>YIELD CAP: 100%</span>
              <span>FORECAST: STORM</span>
            </div>
            {/* Circular leaf emblem */}
            <div className="w-12 h-12 rounded-full border border-palace-gold/35 flex items-center justify-center p-2">
              <div className="w-5 h-5 bg-gradient-to-br from-palace-amber to-emerald-500 rounded-tr-xl rounded-bl-xl opacity-80" />
            </div>
          </div>
        );
      case "rover-seend":
        return (
          <div className="absolute inset-0 bg-[#0A0B0E] flex items-center justify-center overflow-hidden">
            {/* Visual scanner lines */}
            <div className="absolute top-1/2 inset-x-0 h-0.5 bg-red-500/40 animate-pulse" />
            {/* LiDAR rings */}
            <div className="absolute w-24 h-24 rounded-full border border-sky-500/20 animate-ping" style={{ animationDuration: "3s" }} />
            {/* Obstacle grids */}
            <div className="w-20 h-20 border border-sky-500/30 flex items-center justify-center relative rotate-45">
              <div className="w-4 h-4 bg-sky-500/45 absolute top-2 left-2" />
              <div className="w-5 h-5 bg-red-400/45 absolute bottom-2 right-1" />
            </div>
            <div className="absolute bottom-2 left-2 text-[7px] font-mono text-sky-400">
              LiDAR-SLAM GPS
            </div>
          </div>
        );
      default:
        return (
          <div className="absolute inset-0 bg-stone-900 flex items-center justify-center">
            <Folder className="w-12 h-12 text-palace-gold/30" />
          </div>
        );
    }
  };

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-palace-void flex flex-col justify-center items-center overflow-hidden">
      <LightBeam />

      {/* Decorative Curtains / Tapestry columns representing expensive gallery look */}
      <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-palace-crimson border-r border-palace-gold/20 shadow-lg hidden lg:block" />
      <div className="absolute top-0 bottom-0 right-0 w-2.5 bg-palace-crimson border-l border-palace-gold/20 shadow-lg hidden lg:block" />

      <RoomTitle
        num={6}
        title="THE PROJECTS HALL"
        subtitle="Each canvas framed in gold holds a breakthrough. Hover and peek into my source-code exhibitions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full z-20 mt-8">
        {RESUME.projects.map((proj) => {
          const isSelected = selectedProject === proj.id;
          return (
            <div
              key={proj.id}
              className="relative group transition-all duration-300"
              onMouseEnter={() => setSelectedProject(proj.id)}
              onMouseLeave={() => setSelectedProject(null)}
            >
              <GoldFrame glow={isSelected} className="cursor-pointer">
                {/* Visual Art Canvas */}
                <div className="relative h-48 md:h-56 select-none shadow-inner border-b border-palace-gold-deep/20">
                  {renderCSSPainting(proj.id)}
                  
                  {/* Glass panel shading */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>

                {/* Museum Placard Style Info Panel below Canvas */}
                <div className="p-4 border-t border-palace-gold-deep/10 bg-gradient-to-b from-palace-stone to-black/90">
                  <div className="flex justify-between items-start">
                    <h3 className="font-display text-sm text-palace-gold-bright tracking-wider uppercase">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-[9px] text-palace-gold border border-palace-gold/30 px-1.5 py-0.5 rounded">
                      {proj.year}
                    </span>
                  </div>

                  <p className="font-accent text-xs italic text-palace-cream/60 mt-1">
                    {proj.tagline}
                  </p>

                  <div className="my-2.5 flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono bg-palace-gold-deep/20 text-palace-gold border border-palace-gold/15 px-1.5 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Placard descriptive labels */}
                  <p className="font-serif text-xs leading-relaxed text-[#FAF3E0]/75 line-clamp-2">
                    {proj.description}
                  </p>

                  <div className="mt-3.5 pt-3.5 border-t border-palace-gold-deep/15 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-palace-amber flex items-center gap-1 shrink-0">
                      <Sparkles className="w-3 h-3 text-palace-amber animate-pulse" />
                      {proj.impact}
                    </span>
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-palace-cream/50 hover:text-palace-gold-bright flex items-center gap-1 transition-colors select-none ml-2"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </GoldFrame>

              {/* Floating Velvet Rope Visual divider between grids on hover */}
              <div className="absolute -bottom-5 inset-x-8 h-1 bg-gradient-to-r from-transparent via-palace-crimson to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 pointer-events-none" />
            </div>
          );
        })}
      </div>

      {/* Glossy marble reflection panel below the gallery mock wall */}
      <div className="w-full max-w-5xl h-32 relative hidden md:block overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0705] to-transparent z-10" />
        <div className="marble-reflection w-full grid grid-cols-2 gap-10 opacity-10">
          {RESUME.projects.slice(0, 2).map((proj) => (
            <div key={`ref-${proj.id}`} className="h-44 border border-palace-gold/15 rounded-sm overflow-hidden select-none">
              {renderCSSPainting(proj.id)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
