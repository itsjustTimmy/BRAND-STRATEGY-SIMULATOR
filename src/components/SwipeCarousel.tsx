import { useState, useRef, useEffect } from "react";
import { CompanyCaseStudy } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Compass, Flame, TrendingUp, Sparkles, Plus } from "lucide-react";

interface SwipeCarouselProps {
  companies: CompanyCaseStudy[];
  onSelectCompany: (company: CompanyCaseStudy) => void;
  selectedCompanyId: string;
}

export default function SwipeCarousel({ companies, onSelectCompany, selectedCompanyId }: SwipeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync index if outer study changes
  useEffect(() => {
    const idx = companies.findIndex((c) => c.id === selectedCompanyId);
    if (idx !== -1) {
      setCurrentIndex(idx);
    }
  }, [selectedCompanyId, companies]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % companies.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + companies.length) % companies.length);
  };

  const activeCompany = companies[currentIndex] || companies[0];

  return (
    <div className="relative w-full space-y-6">
      {/* Swipe Header Controls */}
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex w-2.5 h-2.5 rounded-full bg-[#0052FF] animate-pulse" />
          <h3 className="text-sm font-display font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Swipe Executive Directory ({currentIndex + 1} / {companies.length})
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-white/10 bg-[#161617]/50 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 hover:bg-[#1e1e20] transition cursor-pointer"
            title="Previous Story"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-white/10 bg-[#161617]/50 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/20 hover:bg-[#1e1e20] transition cursor-pointer"
            title="Next Story"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Swipe Deck Container (Notion + Apple presentation style card projection) */}
      <div 
        ref={containerRef}
        className="relative overflow-visible min-h-[380px] w-full flex items-center justify-center py-4"
      >
        <AnimatePresence mode="popLayout">
          {activeCompany && (
            <motion.div
              key={activeCompany.id}
              initial={{ opacity: 0, scale: 0.95, x: 80, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -80, rotateY: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl"
            >
              <div 
                onClick={() => onSelectCompany(activeCompany)}
                className={`glass-card rounded-[24px] p-6 sm:p-8 relative overflow-hidden transition-all duration-300 border border-white/10 hover:border-[#0052FF]/50 shadow-2xl hover:shadow-[0_20px_40px_rgba(0,82,255,0.18)] cursor-pointer group flex flex-col justify-between`}
              >
                {/* Visual Glow Ambient Background in active card */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-tr from-[#0052FF]/10 to-transparent rounded-full filter blur-[50px] pointer-events-none group-hover:from-[#0052FF]/20 transition-all duration-500" />
                
                {/* Card Header */}
                <div className="relative z-10 flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    {/* Glowing Logo Circle */}
                    <div className="w-14 h-14 rounded-2xl bg-neutral-900/80 border border-white/10 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                      {activeCompany.logo}
                    </div>
                    <div>
                      <h4 className="text-2xl font-display font-extrabold text-white tracking-tight group-hover:text-[#00D8FF] transition-colors">
                        {activeCompany.name}
                      </h4>
                      <p className="text-xs text-neutral-400 font-mono mt-0.5">
                        {activeCompany.origin} · Est. {activeCompany.founded}
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-neutral-300 group-hover:border-[#0052FF]/30 group-hover:text-[#0052FF] transition-colors">
                    {activeCompany.field}
                  </span>
                </div>

                {/* Main Pitch / Hook */}
                <div className="relative z-10 my-6 sm:my-8 space-y-3">
                  <div className="flex gap-1.5 text-xs text-[#00D8FF] font-mono items-center uppercase tracking-widest">
                    <Flame className="w-3.5 h-3.5 fill-[#00D8FF]/20" />
                    <span>THE ORIGIN STATEMENT</span>
                  </div>
                  <p className="text-zinc-200 text-sm sm:text-base leading-relaxed font-light font-sans line-clamp-3">
                    {activeCompany.story}
                  </p>
                </div>

                {/* Metrics highlights inside card */}
                <div className="relative z-10 grid grid-cols-3 gap-3 pt-6 border-t border-white/5 text-center bg-black/20 rounded-xl p-3 sm:p-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">VALUATION</span>
                    <span className="text-xs sm:text-sm font-display font-bold text-[#0066FF] tracking-tight">{activeCompany.valuation}</span>
                  </div>
                  <div className="space-y-1 border-x border-white/5">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">EMPLOYEES</span>
                    <span className="text-xs sm:text-sm font-display font-bold text-white tracking-tight">{activeCompany.employees}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">ACTIVE</span>
                    <span className="text-xs sm:text-sm font-display font-bold text-white tracking-tight">{activeCompany.yearsActive}</span>
                  </div>
                </div>

                {/* Touch Feedback trigger */}
                <div className="mt-5 flex items-center justify-between text-xs font-display text-neutral-400 group-hover:text-white transition-colors">
                  <span className="flex items-center gap-1">
                    <Compass className="w-4 h-4 text-[#0052FF]" />
                    <span>Tap to inspect real business mechanics</span>
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0052FF] group-hover:border-[#0052FF] transition-all duration-300">
                    <Plus className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slide Indicators DOTS */}
      <div className="flex justify-center gap-1.5 pt-2">
        {companies.map((company, index) => (
          <button
            key={company.id}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentIndex ? "w-8 bg-[#0052FF]" : "w-2 bg-neutral-700 hover:bg-neutral-500"
            }`}
            title={`Select ${company.name}`}
          />
        ))}
      </div>
    </div>
  );
}
