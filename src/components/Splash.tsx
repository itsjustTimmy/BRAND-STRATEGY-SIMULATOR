import { motion } from "motion/react";
import { Sparkles, Compass, ShieldCheck } from "lucide-react";

interface SplashProps {
  onEnter: () => void;
}

export default function Splash({ onEnter }: SplashProps) {
  return (
    <div className="fixed inset-0 min-h-screen bg-[#0D0D0D] text-white flex flex-col justify-between p-6 sm:p-12 z-[100] overflow-hidden">
      {/* Background Ambience Grid and Glowing Orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-gradient-to-tr from-[#0052FF]/20 to-transparent rounded-full filter blur-[120px] pulse-glow-element pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[25rem] h-[25rem] bg-gradient-to-tr from-[#00D8FF]/10 to-transparent rounded-full filter blur-[100px] pointer-events-none" />

      {/* Top Section */}
      <div className="flex justify-between items-center relative z-10 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#0052FF] flex items-center justify-center font-display font-black text-sm tracking-widest glow-blue">
            GV
          </div>
          <span className="font-display font-medium text-xs tracking-[0.2em] text-neutral-400 uppercase">
            GOKE VAULT
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-[#0052FF]" />
          <span>EST. 2026 // BI-AXIAL PROTOCOL</span>
        </div>
      </div>

      {/* Main Pitch / Narrative Block in the Center */}
      <div className="my-auto flex flex-col items-center justify-center text-center relative z-10 max-w-4xl mx-auto space-y-8 px-4">
        {/* Futuristic Floating Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-2 text-xs font-display tracking-widest uppercase text-[#00D8FF]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Billion-Dollar Playbook</span>
        </motion.div>

        {/* Large Cinematic Typography Header */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight leading-[1.05]"
          >
            The Alignment <br />
            <span className="bg-gradient-to-r from-white via-[#93C5FD] to-[#0052FF] bg-clip-text text-transparent glow-blue-text">
              of Brand & Power
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-neutral-400 text-sm sm:text-lg max-w-2xl mx-auto font-sans font-light leading-relaxed"
          >
            &ldquo;Most businesses underperform not because the product is bad, but because the founder 
            hasn't positioned themselves or their brand properly. We develop the Person and the Brand together.&rdquo;
          </motion.p>
        </div>

        {/* Interactive Enter Trigger */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="pt-4"
        >
          <button
            onClick={onEnter}
            className="px-8 py-4 rounded-full bg-white text-black font-display font-semibold tracking-wide hover:bg-[#0052FF] hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_10px_35px_rgba(0,82,255,0.4)] relative group flex items-center gap-3 cursor-pointer"
          >
            <span>Decrypt Strategy Vault</span>
            <Compass className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
            <div className="absolute inset-0 -m-1 rounded-full border border-[#0052FF]/30 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 pointer-events-none" />
          </button>
        </motion.div>
      </div>

      {/* Footer Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center relative z-10 w-full max-w-7xl mx-auto text-[10px] text-neutral-500 font-mono gap-4 border-t border-white/5 pt-6">
        <div>DESIGNED FOR CYBERNETIC EDUCATION © 2026</div>
        <div className="flex gap-4">
          <span className="hover:text-white cursor-pointer transition">APPLE STYLE</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition">STRIPE RELIABILITY</span>
          <span>•</span>
          <span className="hover:text-white cursor-pointer transition">DUOLINGO RETENTION</span>
        </div>
      </div>
    </div>
  );
}
