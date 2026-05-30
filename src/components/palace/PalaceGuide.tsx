import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PalaceGuideProps {
  currentRoom: number; // 1 to 8
}

export const PalaceGuide: React.FC<PalaceGuideProps> = ({ currentRoom }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [bubbleText, setBubbleText] = useState("");
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: "user" | "guide"; text: string }[]>([]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Elegant museum guide narratives
  const DEFAULT_DIALOGUES: Record<number, string> = {
    1: "Greetings, traveler. I am the Sentinel of Prranith's Memory Palace. Tap me at any time to open our private discourse.",
    2: "Gaze upon these gilded exhibits. Each capsule houses a monument to a core system-level engineering breakthrough.",
    3: "Here floats Prranith's technical lexicon. Hover over these glowing repositories of real systems command.",
    4: "Observe the timeline folders of our archives. Here lies the rigorous documentation of his corporate actions.",
    5: "Listen to the study's quiet hum. Within these shelves are preserved the transcripts of his academic foundation.",
    6: "Step forward onto the gold pedestals of our Honors gallery. These accolades have been verified under shining spotlights.",
    7: "Approach the scholar's wooden desk. Draft an message on aged parchment, or consult my server archives.",
    8: "Behold the starry terrace. Our journey through the palace concludes here, yet our communication has just begun."
  };

  useEffect(() => {
    setBubbleDismissed(false);
    setBubbleText(DEFAULT_DIALOGUES[currentRoom] || "Greetings, traveler.");
    if (chatMessages.length === 0) {
      setChatMessages([
        {
          sender: "guide",
          text: "Greetings, honored visitor. I am the Digital Shadow of Prranith. Having cataloged his research on satellite U-Net networks, Windows systems, and core C++ backend code, I am prepared to answer your queries. Ask me about: 'Sentinel360', 'Amazon ML Selection', or 'Google Earth Engine Segmentations'."
        }
      ]);
    }
  }, [currentRoom]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, isOpen]);

  const handleSendChat = async () => {
    if (!userInput.trim()) return;
    const prompt = userInput;
    setChatMessages((prev) => [...prev, { sender: "user", text: prompt }]);
    setUserInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/guide/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt, history: chatMessages, room: currentRoom }),
      });
      const data = await response.json();
      if (data.reply) {
        setChatMessages((prev) => [...prev, { sender: "guide", text: data.reply }]);
        setBubbleText(data.reply.slice(0, 85) + (data.reply.length > 85 ? "..." : ""));
      } else {
        setChatMessages((prev) => [
          ...prev,
          { sender: "guide", text: "My server synapses are quiet. Let me remind you that Prranith is a LeetCode Guardian and developer of Sentinel360 - handles 1 Gbps traffic, 500+ pkts/sec!" }
        ]);
      }
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { sender: "guide", text: "The signal falters, yet Prranith's achievements stand firm: Top 3.7% in Amazon ML program and publisher of published geospatial models." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Visual Humanoid CSS Avatar at Bottom-Left */}
      <div className="fixed bottom-6 left-80 md:left-[344px] z-40 hidden md:flex items-end gap-4 pointer-events-none">
        
        {/* CSS Realistic Humanoid Avatar */}
        <div
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto cursor-pointer relative w-[48px] h-[160px] flex flex-col items-center hover:scale-105 transition-all duration-350 group"
          role="button"
          aria-label="Speak with Palace Guide"
        >
          {/* Waveform Ambient Golden Pulsing Halo */}
          <div className="absolute top-1 w-6 h-6 rounded-full bg-palace-amber/12 group-hover:bg-palace-amber/25 animate-ping duration-1000" />
          
          {/* Grounding Shadow Ellipse */}
          <div className="avatar-shadow absolute bottom-0 w-[40px] h-[8px] bg-radial from-black/70 to-transparent blur-sm transform translate-y-1" />

          {/* Legs & Shoes (56px tall total) */}
          <div className="absolute bottom-[4px] flex gap-[3px] z-10 select-none">
            {/* Left Leg */}
            <div className="flex flex-col items-center">
              <div className="w-[6px] h-[48px] bg-[#101012] border-r border-stone-900" />
              <div className="w-[10px] h-[5px] bg-[#18120e] rounded-b-sm rounded-l-md" />
            </div>
            {/* Right Leg */}
            <div className="flex flex-col items-center">
              <div className="w-[6px] h-[48px] bg-[#101012]" />
              <div className="w-[10px] h-[5px] bg-[#18120e] rounded-b-sm rounded-r-md" />
            </div>
          </div>

          {/* Torso & Suit (52px × 36px) */}
          <div 
            className="absolute bottom-[52px] w-[36px] h-[52px] bg-gradient-to-b from-[#181A26] to-[#0A0D15] rounded-t-md flex flex-col items-center overflow-visible shadow-md border-t border-stone-850/30" 
            style={{ 
              transformOrigin: "bottom center", 
              animation: "avatar-breathe 4s infinite ease-in-out",
              boxShadow: "inset -3px 0 8px rgba(0,0,0,0.5), inset 2px 0 6px rgba(240,180,100,0.15)"
            }}
          >
            {/* White Shirt Collar V Shape */}
            <div className="w-[14px] h-[16px] bg-white absolute top-0" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
            
            {/* Classy Gold Silk Tie */}
            <div className="w-[4px] h-[34px] bg-gradient-to-b from-palace-gold-bright to-palace-gold-deep absolute top-1 rounded-b-sm" />
            
            {/* Suit Lapels */}
            <div className="w-[10px] h-[26px] bg-[#222432] absolute top-0 left-0" style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }} />
            <div className="w-[10px] h-[26px] bg-[#222432] absolute top-0 right-0" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }} />
            
            {/* Left Arm & Hand */}
            <div 
              style={{
                position: "absolute",
                left: "-18px",
                top: "8px",
                width: "14px",
                height: "28px",
                background: "linear-gradient(to bottom, #222432, #1a1d28)",
                borderRadius: "6px 0 0 6px",
                animation: "arm-swing 1.2s infinite ease-in-out",
                transformOrigin: "top center"
              }}
            >
              {/* Left Hand */}
              <div style={{
                position: "absolute",
                bottom: "-6px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "8px",
                height: "6px",
                backgroundColor: "#E0A882",
                borderRadius: "50%"
              }} />
            </div>
            
            {/* Right Arm & Hand */}
            <div 
              style={{
                position: "absolute",
                right: "-18px",
                top: "8px",
                width: "14px",
                height: "28px",
                background: "linear-gradient(to bottom, #222432, #1a1d28)",
                borderRadius: "0 6px 6px 0",
                animation: "arm-swing 1.2s infinite ease-in-out",
                animationDelay: "-0.6s",
                transformOrigin: "top center"
              }}
            >
              {/* Right Hand */}
              <div style={{
                position: "absolute",
                bottom: "-6px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "8px",
                height: "6px",
                backgroundColor: "#E0A882",
                borderRadius: "50%"
              }} />
            </div>
          </div>

          {/* Elegant Slim Neck (10px x 10px) */}
          <div className="absolute top-[48px] w-[10px] h-[10px] bg-[#E0A882] z-10 shadow-sm" />

          {/* Human Oval Head & Hair (28px × 34px) */}
          <div className="absolute top-[16px] w-[28px] h-[34px] bg-gradient-to-b from-[#F0C5A3] to-[#E0A882] rounded-full flex flex-col items-center z-20">
            {/* Trimmed Hairpiece */}
            <div className="absolute top-0 w-[30px] h-[14px] bg-[#2A1B10] rounded-t-full flex items-end">
              <div className="w-[12px] h-[1px] bg-white/20 ml-2 rounded-full filter blur-[0.4px]" />
              {/* Discrete Sideburns */}
              <div className="absolute bottom-[-3px] left-[1px] w-[3px] h-[6px] bg-[#2A1B10] rounded-b-sm" />
              <div className="absolute bottom-[-3px] right-[1px] w-[3px] h-[6px] bg-[#2A1B10] rounded-b-sm" />
            </div>

            {/* Tiny Ellipse Eyes */}
            <div className="flex gap-[6px] mt-[16px]">
              <div className="w-[3px] h-[4px] bg-[#1A0E05] rounded-full relative">
                <div className="absolute top-[0.5px] right-[0.5px] w-[1px] h-[1px] bg-white rounded-full" />
              </div>
              <div className="w-[3px] h-[4px] bg-[#1A0E05] rounded-full relative">
                <div className="absolute top-[0.5px] right-[0.5px] w-[1px] h-[1px] bg-white rounded-full" />
              </div>
            </div>

            {/* Tiny Soft Nose and Lips */}
            <div className="w-[2px] h-[3px] bg-[#C5805A] rounded-full mt-[1px] opacity-70" />
            <div className="w-[8px] h-[1px] bg-[#963C3C] rounded-full mt-[2px]" />
          </div>
        </div>

        {/* Beautiful Palace Notice Board Speech Bubble */}
        <AnimatePresence>
          {bubbleText && !isOpen && !bubbleDismissed && (
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 15 }}
              onClick={() => setIsOpen(true)}
              className="pointer-events-auto cursor-pointer max-w-[280px] bg-[#0A0705]/92 border border-palace-gold/30 border-l-[3px] border-l-palace-gold p-4 pr-7 shadow-2xl relative select-none font-serif text-[14px] italic leading-relaxed text-palace-cream rounded-sm"
              style={{
                boxShadow: "0 10px 30px rgba(0,0,0,0.65)"
              }}
            >
              {/* Manual Close Button to dismiss the speech bubble */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Avoid opening the details chat list drawers
                  setBubbleDismissed(true);
                }}
                className="absolute top-1.5 right-1.5 text-palace-gold/40 hover:text-white font-accent font-bold text-[9px] cursor-pointer focus:outline-none p-0.5 border border-transparent hover:border-palace-gold/20 rounded transition-all"
                title="Dismiss Guideline"
              >
                ✕
              </button>

              <div className="absolute left-[-6px] bottom-6 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[6px] border-r-palace-gold" />
              <p className="leading-relaxed">"{bubbleText}"</p>
              
              <div className="mt-2.5 flex items-center justify-end text-[10px] text-palace-gold-bright uppercase tracking-[0.14em] font-accent gap-1 border-t border-palace-gold-deep/20 pt-1.5 font-bold">
                <span>View Details</span>
                <span>[→]</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Launcher Button on Small Screens */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 md:hidden z-40 p-4 rounded-full bg-[#7A1F1F] border border-palace-gold text-palace-cream shadow-2xl flex items-center justify-center cursor-pointer"
        aria-label="Open Conversation"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Dialogue Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ ease: "easeOut", duration: 0.3 }}
            className="fixed inset-y-0 left-0 w-full max-w-md bg-[#1C1510]/98 border-r border-palace-gold/35 z-50 flex flex-col shadow-2xl backdrop-blur-md"
          >
            {/* Header Directory Plaque layout */}
            <div className="p-5 border-b border-palace-gold/25 flex items-center justify-between bg-[#150E0A] texture-dark-wood">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-palace-gold bg-gradient-to-b from-palace-crimson to-[#4A1010] flex items-center justify-center text-[#FAF3E0] font-display font-black text-xs shadow-md">
                  OP
                </div>
                <div>
                  <h3 className="font-display text-xs tracking-[0.15em] text-palace-gold-bright uppercase">Oracle of the Palace</h3>
                  <p className="text-[10px] font-accent text-[#FAF3E0]/50 tracking-wider">Keeper of Prranith's Architectural Ledger</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded border border-palace-gold/20 hover:border-palace-gold-bright text-palace-gold-bright hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Close dialogue panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Narrative Feed */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar bg-[#0A0705]/92">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] p-4 rounded-xl text-[14.5px] leading-relaxed font-serif ${
                      msg.sender === "user"
                        ? "bg-[#7A1F1F]/90 text-white border border-[#9A2E2E]/25 rounded-tr-none"
                        : "bg-[#1C1510] border border-palace-gold/25 text-[#FAF3E0] rounded-tl-none shadow-xl"
                    }`}
                  >
                    {msg.sender === "guide" && (
                      <div className="flex items-center gap-1.5 mb-1.5 text-[9px] uppercase tracking-[0.16em] font-accent text-palace-gold-bright font-bold">
                        <Sparkles className="w-3 h-3 text-palace-gold-bright" />
                        <span>PALACE COHORTS</span>
                      </div>
                    )}
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#1C1510] border border-palace-gold/25 text-[#FAF3E0]/70 p-4 rounded-xl rounded-tl-none flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-palace-gold animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-palace-gold animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-palace-gold animate-bounce" style={{ animationDelay: "300ms" }} />
                    <span className="font-accent italic text-xs tracking-wide ml-1">Whispering to the library indexes...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Catalog Labels */}
            <div className="p-3.5 border-t border-palace-gold/15 bg-[#150E0A] flex gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setUserInput("Who built Sentinel360, and what throughput was hit?")}
                className="whitespace-nowrap px-3 py-1.5 rounded border border-palace-gold/25 hover:border-palace-gold-bright hover:bg-white/5 text-[10.5px] tracking-wide font-accent text-[#FAF3E0]/80 transition-all cursor-pointer uppercase"
              >
                Sentinel360 Log
              </button>
              <button
                onClick={() => setUserInput("What did Prranith study at KMIT and what is his academic score?")}
                className="whitespace-nowrap px-3 py-1.5 rounded border border-palace-gold/25 hover:border-palace-gold-bright hover:bg-white/5 text-[10.5px] tracking-wide font-accent text-[#FAF3E0]/80 transition-all cursor-pointer uppercase"
              >
                Academic Record
              </button>
              <button
                onClick={() => setUserInput("Tell me of his satellite crop U-Net research publication.")}
                className="whitespace-nowrap px-3 py-1.5 rounded border border-palace-gold/25 hover:border-palace-gold-bright hover:bg-white/5 text-[10.5px] tracking-wide font-accent text-[#FAF3E0]/80 transition-all cursor-pointer uppercase"
              >
                Published Papers
              </button>
            </div>

            {/* Input Parchment */}
            <div className="p-4 border-t border-palace-gold/30 bg-[#1C1510] flex gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                placeholder="Ask of Sentinel360, publications, Amazon ML..."
                className="flex-1 bg-[#0A0705] border border-palace-gold/25 rounded px-4 py-3 text-sm text-[#FAF3E0] focus:outline-none focus:border-palace-gold-bright focus:ring-0 transition-all placeholder:text-[#FAF3E0]/35 font-serif"
              />
              <button
                onClick={handleSendChat}
                disabled={loading || !userInput.trim()}
                className="px-4 rounded bg-[#7A1F1F] hover:bg-[#5C1515] text-white font-display text-[11px] uppercase tracking-widest border border-palace-gold flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes avatar-breathe {
          0%, 100% { transform: scaleY(1) translateY(0); }
          50% { transform: scaleY(1.03) translateY(-2px); }
        }
        @keyframes arm-swing {
          0%, 100% { transform: rotateZ(-45deg); }
          50% { transform: rotateZ(45deg); }
        }
        .avatar-shadow {
          background: radial-gradient(ellipse at center, rgba(0,0,0,0.7), transparent 70%);
        }
      `}</style>
    </>
  );
};
