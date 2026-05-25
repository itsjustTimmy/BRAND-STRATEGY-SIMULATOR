import { useState } from "react";
import { CompanyCaseStudy } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Users, 
  Flame, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  ShieldAlert, 
  Lightbulb, 
  Milestone,
  CheckCircle,
  Gem
} from "lucide-react";

interface CaseStudyDetailProps {
  company: CompanyCaseStudy;
}

const SETH_GODIN_STRATEGIES = [
  {
    title: "1 — Lead with WHY, not what",
    summary: "People don't buy products. They buy reasons.",
    details: "The most powerful marketing starts with the purpose behind what you're offering — not the features, not the price. A clear, honest WHY creates connection before a transaction even happens."
  },
  {
    title: "2 — Serve one specific person, not everyone",
    summary: "The instinct to appeal to everyone is what makes marketing fail.",
    details: "The more specific your audience, the more deeply your message lands. Find the smallest viable audience and serve them better than anyone else. Everyone else who follows is a bonus."
  },
  {
    title: "3 — Be a farmer, not a hunter",
    summary: "Hunters chase. Farmers plant, tend, and harvest over time.",
    details: "Great marketing is consistent, patient, and cumulative. It builds trust slowly through repeated value — not one aggressive push."
  }
];

const SETH_GODIN_PLAYBOOK = [
  {
    title: "Value before pitch",
    text: "Lead every interaction with something genuinely useful. A tip, an insight, a warning. The offer comes after trust is established, never before."
  },
  {
    title: "Smallest viable audience",
    text: "Don't try to reach the mass market. Find the specific group of people who desperately need what you offer and speak directly to them. Depth over width."
  },
  {
    title: "Tell the story your audience tells themselves",
    text: "People buy based on identity. The best marketing reflects back how your audience already sees themselves, or how they want to. It doesn't interrupt — it resonates."
  },
  {
    title: "Tension creates action",
    text: "People change when the cost of staying the same feels greater than the cost of moving forward. Good marketing creates that tension honestly, without manipulation."
  },
  {
    title: "Permission over interruption",
    text: "Earned attention is worth more than bought attention. Build an audience that wants to hear from you. That asset compounds forever. Ads stop the moment you stop paying."
  },
  {
    title: "Remarkability spreads",
    text: "Only remarkable things get talked about. If your product, your content, or your service isn't worth mentioning to a friend, no marketing budget fixes that. Build something worth remarking on first."
  },
  {
    title: "Social proof over self-promotion",
    text: "What others say about you carries ten times the weight of what you say about yourself. Real stories from real people in your actual community are your most powerful marketing asset."
  },
  {
    title: "Consistency beats virality",
    text: "Showing up reliably every week for a year builds more trust than one viral moment that never repeats. Audiences reward predictability. Algorithms do too."
  }
];

const UNCHANGING_RULES = [
  "Never compete on price alone. There will always be someone cheaper. Compete on meaning, trust, and the experience of engaging with you.",
  "Your channel is where your audience already lives. Don't build where you want to be. Go where they already spend their attention and bring value there.",
  "Marketing is not about convincing. It's about finding the people who already believe what you believe — and letting them know you exist.",
  "People don't want what you make. They want what it does for them, and more importantly, how it makes them feel about themselves.",
  "If you have to persuade someone to care, they're probably not your customer. Find the people already looking for what you offer."
];

export default function CaseStudyDetail({ company }: CaseStudyDetailProps) {
  const [expandedStrategy, setExpandedStrategy] = useState<number | null>(null);

  const toggleStrategy = (idx: number) => {
    setExpandedStrategy(expandedStrategy === idx ? null : idx);
  };

  return (
    <div className="space-y-8">
      {/* Cinematic Brand Header Profile */}
      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#111112] via-[#141416] to-[#0D0D0D] border border-white/10 p-6 sm:p-10 shadow-2xl">
        <div className="absolute inset-0 bg-radial-gradient from-[#0052FF]/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Pulsing Logo Sphere */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-neutral-900 border border-white/15 shadow-xl flex items-center justify-center text-4xl sm:text-5xl shrink-0">
              {company.logo}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest bg-[#0052FF]/10 text-[#0066FF] border border-[#0052FF]/20 uppercase">
                  {company.field}
                </span>
                <span className="text-xs text-neutral-500 font-mono">EST. {company.founded}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-none">
                {company.name}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 font-sans flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00D8FF]" />
                <span>Originated in {company.origin} · {company.yearsActive} Active</span>
              </p>
            </div>
          </div>

          {/* Core Numbers Overview */}
          <div className="grid grid-cols-3 gap-3 bg-neutral-900/40 p-3 sm:p-4 rounded-2xl border border-white/5 md:w-auto w-full text-center">
            <div className="space-y-1 px-3">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">VALUATION</span>
              <span className="text-xs sm:text-sm font-display font-bold text-[#00D8FF]">{company.valuation}</span>
            </div>
            <div className="space-y-1 border-x border-white/5 px-3">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block">EMPLOYEES</span>
              <span className="text-xs sm:text-sm font-display font-bold text-white">{company.employees}</span>
            </div>
            <div className="space-y-1 px-3">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono block font-sans">STATUS</span>
              <span className="text-xs sm:text-sm font-display font-bold text-emerald-400 flex items-center justify-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" /> Sovereign
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Narrative Sections: Two-Column layout matching Duolingo + Notion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Origin & Growth Timeline */}
        <div className="space-y-8">
          
          {/* Section: Origin Story */}
          <div className="glass-card rounded-[24px] p-6 sm:p-8 space-y-4">
            <div className="flex gap-2.5 items-center border-b border-white/5 pb-3">
              <BookOpen className="w-5 h-5 text-[#0052FF]" />
              <h3 className="text-lg font-display font-extrabold text-white tracking-tight">The Origin Narrative</h3>
            </div>
            <p className="text-sm font-sans font-light leading-relaxed text-zinc-300">
              {company.story}
            </p>
            <div className="p-4 rounded-xl bg-[#0052FF]/5 border border-[#0052FF]/10 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-display font-bold text-[#0066FF] tracking-widest uppercase">
                <Flame className="w-4 h-4" />
                <span>The Sovereign Pivot</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                {company.turningPoint}
              </p>
            </div>
          </div>

          {/* Section: Growth Timeline (Fulfills Category 6: Growth Timeline Visualization) */}
          <div className="glass-card rounded-[24px] p-6 sm:p-8 space-y-6">
            <div className="flex gap-2.5 items-center border-b border-white/5 pb-3 justify-between">
              <div className="flex items-center gap-2.5">
                <Milestone className="w-5 h-5 text-[#00D8FF]" />
                <h3 className="text-lg font-display font-extrabold text-white tracking-tight">Growth Milestones</h3>
              </div>
              <span className="text-[10px] font-mono uppercase bg-neutral-900 px-2 py-1 rounded border border-white/5 text-neutral-400">
                Chronology
              </span>
            </div>

            {/* Visual Timeline (Fully custom glowing vector lines) */}
            <div className="relative pl-6 space-y-6">
              {/* Glowing Timeline Line */}
              <div className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[#0052FF] via-[#00D8FF] to-neutral-800" />
              
              {company.revenueMilestones.map((item, idx) => (
                <div key={idx} className="relative group space-y-1">
                  {/* Glowing Node Marker */}
                  <div className="absolute -left-[23px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0D0D0D] border-2 border-[#0052FF] group-hover:border-[#00D8FF] group-hover:scale-125 transition-all duration-200 shadow-lg shadow-[#0052FF]/20" />
                  
                  <span className="text-xs font-mono font-bold text-[#00D8FF]">{item.year}</span>
                  <p className="text-sm font-sans font-medium text-white">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Key Strategy, Marketing Tactics & Takeaways */}
        <div className="space-y-8">
          
          {/* Section: Key Strategic Frameworks (Fulfills Category 7: Key Strategy Cards) */}
          <div className="glass-card rounded-[24px] p-6 sm:p-8 space-y-5">
            <div className="flex gap-2.5 items-center border-b border-white/5 pb-3">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-display font-extrabold text-white tracking-tight">Key Business Strategies</h3>
            </div>
            
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Tap any core strategic decision vector below to unlock deep global alignment details derived from Set Godin's timeless principles:
            </p>

            <div className="space-y-3">
              {SETH_GODIN_STRATEGIES.map((strategy, idx) => {
                const isExpanded = expandedStrategy === idx;
                return (
                  <div 
                    key={idx}
                    onClick={() => toggleStrategy(idx)}
                    className={`p-4 rounded-xl border transition-all duration-250 cursor-pointer ${
                      isExpanded 
                        ? "bg-[#0052FF]/5 border-[#0052FF] shadow-inner" 
                        : "bg-neutral-950/40 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex gap-3 items-center">
                        <span className="w-6 h-6 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center text-xs font-mono text-[#00D8FF]">
                          {idx + 1}
                        </span>
                        <h5 className="text-xs sm:text-sm font-display font-bold text-white tracking-tight">
                          {strategy.title}
                        </h5>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-neutral-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-neutral-400" />
                      )}
                    </div>
                    
                    <div className="mt-1.5 pl-9">
                      <span className="text-[11px] text-[#00D8FF]/90 font-mono italic">
                        &ldquo;{strategy.summary}&rdquo;
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs text-zinc-300 leading-relaxed font-sans mt-3 border-t border-white/5 pt-3">
                            {strategy.details}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Marketing and Public Position Campaigns */}
          <div className="glass-card rounded-[24px] p-6 sm:p-8 space-y-5">
            <div className="flex gap-2.5 items-center border-b border-white/5 pb-3">
              <Users className="w-5 h-5 text-[#00D8FF]" />
              <h3 className="text-lg font-display font-extrabold text-white tracking-tight">Marketing Playbook</h3>
            </div>
            
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Timeless tactical elements that outline how elite operations communicate and establish lifetime relationships with audiences:
            </p>

            <div className="grid grid-cols-1 gap-3">
              {SETH_GODIN_PLAYBOOK.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-start bg-neutral-950/40 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0052FF] mt-1.5 shrink-0" />
                  <div>
                    <strong className="text-xs sm:text-sm font-display font-bold text-white tracking-tight block text-neutral-100">
                      {item.title}
                    </strong>
                    <p className="text-xs text-neutral-300 font-sans leading-relaxed mt-1">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-Section: THE RULES THAT DON'T CHANGE */}
            <div className="mt-4 p-5 rounded-2xl border border-amber-500/10 bg-gradient-to-br from-[#120f0a] to-[#0a0a0c] space-y-4">
              <div className="flex gap-2 items-center text-amber-400 border-b border-amber-500/10 pb-2">
                <Flame className="w-4 h-4 shrink-0" />
                <h4 className="text-xs font-display font-extrabold tracking-wider uppercase">The Rules That Don't Change</h4>
              </div>
              <ul className="space-y-3">
                {UNCHANGING_RULES.map((rule, idx) => (
                  <li key={idx} className="text-xs text-zinc-300 font-sans leading-relaxed flex gap-2.5 items-start">
                    <span className="text-amber-500 font-bold shrink-0 mt-0.5">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actionable Takeaways & Lessons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Box: Corporate Challenges */}
            <div className="p-5 rounded-2xl border border-white/5 bg-neutral-950/30 space-y-3">
              <div className="flex gap-2 items-center text-rose-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <h4 className="text-xs font-display font-medium tracking-wider uppercase">Active Challenges</h4>
              </div>
              <ul className="space-y-2">
                {company.challenges.map((challenge, i) => (
                  <li key={i} className="text-[11px] text-zinc-400 font-sans leading-relaxed flex gap-1.5">
                    <span className="text-xs">•</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Box: Actionable Takeaways */}
            <div className="p-5 rounded-2xl border border-white/5 bg-neutral-950/30 space-y-3">
              <div className="flex gap-2 items-center text-[#00D8FF]">
                <Gem className="w-4 h-4 shrink-0" />
                <h4 className="text-xs font-display font-medium tracking-wider uppercase">Vault Takeaways</h4>
              </div>
              <ul className="space-y-2">
                {company.takeaways.map((takeaway, i) => (
                  <li key={i} className="text-[11px] text-zinc-400 font-sans leading-relaxed flex gap-1.5">
                    <span className="text-xs">•</span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
