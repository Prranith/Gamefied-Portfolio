import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Mail, Linkedin, Github, FileText, CheckCircle, Flame } from "lucide-react";
import { RESUME } from "../../data";
import { RoomTitle } from "../ui/RoomTitle";
import { GoldFrame } from "../palace/GoldFrame";
import { WaxSeal } from "../palace/WaxSeal";
import { LightBeam } from "../palace/LightBeam";

export const ContactChamber: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hoveredCircle, setHoveredCircle] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    // Realistically reset form data after a delay
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section className="relative min-height-screen py-16 px-6 lg:px-20 bg-[#0E0A08] flex flex-col justify-center items-center overflow-hidden">
      <LightBeam />

      <RoomTitle
        num={8}
        title="THE CONTACT CHAMBER"
        subtitle="The journey ends. But a conversation can begin. Approach the scholar's desk and write a letter."
      />

      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 z-20 mt-6 relative items-center">
        
        {/* Left Side Wall: Gold-framed portraits of social connections */}
        <div className="md:col-span-4 flex flex-col gap-6 items-center">
          <span className="font-mono text-[9px] tracking-widest text-palace-gold/50 uppercase select-none pointer-events-none mb-2">
            Social Portrait Miniatures
          </span>

          <div className="grid grid-cols-2 gap-5 w-full max-w-[280px]">
            {/* LinkedIn Mini-Portrait Frame */}
            <a
              href={RESUME.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block select-none pointer-events-auto cursor-pointer"
              onMouseEnter={() => setHoveredCircle("ln")}
              onMouseLeave={() => setHoveredCircle(null)}
            >
              <GoldFrame glow={hoveredCircle === "ln"}>
                <div className="p-4 flex flex-col items-center justify-center text-center h-28 bg-gradient-to-b from-palace-stone to-black">
                  <Linkedin className="w-7 h-7 text-[#C9A84C] group-hover:text-palace-gold-bright transition-colors" />
                  <span className="font-display text-[10px] tracking-wide text-palace-cream mt-3 block uppercase">
                    LINKEDIN
                  </span>
                </div>
              </GoldFrame>
            </a>

            {/* GitHub Mini-Portrait Frame */}
            <a
              href={RESUME.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block select-none pointer-events-auto cursor-pointer"
              onMouseEnter={() => setHoveredCircle("gh")}
              onMouseLeave={() => setHoveredCircle(null)}
            >
              <GoldFrame glow={hoveredCircle === "gh"}>
                <div className="p-4 flex flex-col items-center justify-center text-center h-28 bg-gradient-to-b from-palace-stone to-black">
                  <Github className="w-7 h-7 text-[#C9A84C] group-hover:text-palace-gold-bright transition-colors" />
                  <span className="font-display text-[10px] tracking-wide text-palace-cream mt-3 block uppercase">
                    GITHUB
                  </span>
                </div>
              </GoldFrame>
            </a>

            {/* LeetCode Mini-Portrait Frame */}
            <a
              href={RESUME.personal.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block select-none pointer-events-auto cursor-pointer"
              onMouseEnter={() => setHoveredCircle("lc")}
              onMouseLeave={() => setHoveredCircle(null)}
            >
              <GoldFrame glow={hoveredCircle === "lc"}>
                <div className="p-4 flex flex-col items-center justify-center text-center h-28 bg-gradient-to-b from-palace-stone to-black">
                  <span className="font-mono text-xl text-[#C9A84C] group-hover:text-palace-gold-bright font-black transition-colors block">
                    LC
                  </span>
                  <span className="font-display text-[10px] tracking-wide text-palace-cream mt-4 block uppercase leading-none">
                    LEETCODE
                  </span>
                </div>
              </GoldFrame>
            </a>

            {/* Resume Calligraphy Mini-Portrait Frame */}
            <a
              href="https://drive.google.com/drive/folders/185bwmUeJmlX1jimteuiPNze_E0gdguFt?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block select-none pointer-events-auto cursor-pointer"
              onMouseEnter={() => setHoveredCircle("cv")}
              onMouseLeave={() => setHoveredCircle(null)}
            >
              <GoldFrame glow={hoveredCircle === "cv"}>
                <div className="p-4 flex flex-col items-center justify-center text-center h-28 bg-gradient-to-b from-palace-stone to-black">
                  <FileText className="w-7 h-7 text-[#C9A84C] group-hover:text-palace-gold-bright transition-colors" />
                  <span className="font-display text-[10px] tracking-wide text-palace-cream mt-3 block uppercase">
                    RESUME
                  </span>
                </div>
              </GoldFrame>
            </a>
          </div>

          <div className="mt-4 p-3 bg-black/40 border border-palace-gold/15 rounded-lg text-center tracking-widest font-mono text-[9px] w-full max-w-[280px]">
            <p className="text-palace-amber font-bold flex items-center gap-1 justify-center">
              <Mail className="w-3.5 h-3.5 text-palace-amber shrink-0 animate-pulse" />
              {RESUME.personal.email}
            </p>
          </div>
        </div>

        {/* Right Side Center: Scholar's writing desk with candlelight and open parchment letter */}
        <div className="md:col-span-8 relative">
          
          {/* Wooden Desk Outer Enclosure background */}
          <div className="texture-dark-wood p-8 md:p-12 rounded-3xl border border-stone-900 shadow-2xl relative">
            <div className="absolute top-0 inset-x-0 h-2.5 bg-gradient-to-b from-black/20 to-transparent rounded-t-2xl pointer-events-none" />

            {/* Interactive Candle Setup sitting on Desk top corner */}
            <div className="absolute top-4 right-8 flex flex-col items-center z-1 z-30 select-none">
              {/* Flame (using lucide Flame with scale transitions) */}
              <motion.div
                animate={{ scale: [1, 1.1, 0.95, 1.05, 1], rotate: [0, 2, -2, 1, 0] }}
                transition={{ duration: 0.15, repeat: Infinity }}
                className="text-palace-amber"
              >
                <Flame className="w-5 h-5 text-palace-amber filter blur-[0.4px] fill-palace-amber" />
              </motion.div>
              {/* Candle Body wax */}
              <div className="w-2.5 h-8 bg-gradient-to-b from-palace-marble via-palace-marble-dark to-stone-400 rounded-b shadow" />
              <div className="w-5 h-1 bg-[#2C1A0E] rounded-full border-t border-palace-gold-deep/20 mt-0.5" />
            </div>

            {/* Inkwell and Feather Quill illustration decorative floating element */}
            <div className="absolute bottom-4 left-6 flex items-end gap-1.5 opacity-60 z-30 pointer-events-none">
              {/* Inkwell pot */}
              <div className="w-5 h-5 bg-stone-950 border border-stone-800 rounded-lg shadow-inner" />
              {/* Quill feather */}
              <div
                className="w-0.5 h-12 bg-stone-400 rotate-12 origin-bottom transform translate-y-2 translate-x-[-4px]"
                style={{
                  clipPath: "polygon(0 0, 100% 20%, 50% 100%)",
                  boxShadow: "inset 0 1px 2px rgba(255,255,255,0.2)",
                }}
              />
            </div>

            {/* Aged Paper Parchment Form wrapper */}
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="texture-parchment p-6 md:p-8 rounded-xl shadow-inner relative flex flex-col gap-6"
                >
                  <p className="font-mono text-[9px] text-[#7A1F1F] tracking-widest uppercase font-bold block select-none pointer-events-none">
                    DRAFT CONTRACT FORMULA
                  </p>

                  <div className="space-y-5 font-serif text-stone-900">
                    
                    {/* Name: "To" */}
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 border-b border-stone-800/30 pb-1.5 focus-within:border-[#7A1F1F] transition-colors">
                      <label className="font-display text-xs text-[#7A1F1F] font-bold tracking-wider shrink-0 uppercase">To: Prranith Swargam,</label>
                      <input
                        type="text"
                        required
                        placeholder="State your full name..."
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm italic font-medium placeholder:text-stone-500 text-stone-950 w-full"
                      />
                    </div>

                    {/* Email: "From" */}
                    <div className="flex flex-col md:flex-row md:items-baseline gap-2 border-b border-stone-800/30 pb-1.5 focus-within:border-[#7A1F1F] transition-colors">
                      <label className="font-display text-xs text-[#7A1F1F] font-bold tracking-wider shrink-0 uppercase">From: Your Address,</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. yourname@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-sm italic font-medium placeholder:text-stone-500 text-stone-950 w-full"
                      />
                    </div>

                    {/* Message body */}
                    <div className="flex flex-col gap-2">
                      <label className="font-display text-xs text-[#7A1F1F] font-bold tracking-wider uppercase">Message Body:</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Write your parchment contract message here. Proposals, recruitments, or networking opportunities are all preserved..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-stone-100/30 border border-stone-800/15 p-3 rounded-lg outline-none focus:border-[#7A1F1F] focus:ring-1 focus:ring-[#7A1F1F] text-sm leading-relaxed placeholder:text-stone-500 text-stone-950"
                      />
                    </div>

                  </div>

                  {/* Submit wax seal button alignment */}
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-mono text-[8px] text-stone-500 tracking-wider">
                      DESK SEALING SYSTEM #v1
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-6 py-3 bg-[#7A1F1F] hover:bg-[#5E1414] text-white font-mono text-xs font-bold uppercase tracking-widest rounded-lg transition-all active:scale-95 shadow-md border border-[#5A1313] cursor-pointer"
                    >
                      <span>Seal and Send</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="congrats-panel"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-black/45 p-8 rounded-xl border border-palace-gold/30 flex flex-col items-center justify-center text-center text-palace-cream min-h-[300px]"
                >
                  {/* Decorative glowing congrats seal */}
                  <div className="w-16 h-16 rounded-full bg-palace-amber/10 border-2 border-palace-amber flex items-center justify-center text-palace-amber shrink-0 animate-bounce mb-5">
                    <CheckCircle className="w-8 h-8 fill-palace-void" />
                  </div>

                  <h3 className="font-display text-base md:text-xl text-palace-gold-bright tracking-wider uppercase">
                    SEAL OF AUTHENTICITY PLACED
                  </h3>
                  <p className="font-serif italic text-base text-palace-cream/70 max-w-sm mt-2 leading-relaxed">
                    "Thank you, {formData.name}. Your letter has been sealed in crimson wax and safely delivered directly to Prranith's visual inbox."
                  </p>

                  <div className="mt-8 flex gap-2 justify-center select-none">
                    <WaxSeal text="SENT" className="w-12 h-12 border-2 cursor-default" />
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 font-mono text-[10px] tracking-widest text-palace-gold/60 hover:text-palace-gold-bright uppercase transition-all"
                  >
                    Compose Another Letter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
};
