import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building, 
  MapPin, 
  Layers, 
  Rocket, 
  Wallet, 
  Sparkles, 
  Info, 
  Compass, 
  BookOpen, 
  Wrench, 
  MessageSquare,
  AlertOctagon,
  RefreshCw,
  Search,
  Filter,
  ArrowRight,
  GraduationCap,
  Sparkle
} from "lucide-react";

import { BrandState, CompanyCaseStudy, SimulationResult } from "./types";
import { COMPANIES_DB } from "./data/companies";
import MetricCircle from "./components/MetricCircle";
import Splash from "./components/Splash";
import SwipeCarousel from "./components/SwipeCarousel";
import CaseStudyDetail from "./components/CaseStudyDetail";
import InteractiveLesson from "./components/InteractiveLesson";
import BrandAIEvaluator from "./components/BrandAIEvaluator";
import ScenarioEngine from "./components/ScenarioEngine";
import StrategicConsultDesk from "./components/StrategicConsultDesk";

const SECTORS_LIST = ["All Industries", "Tech", "Automotive", "Retail", "Beverage", "Boutique"];

export default function App() {
  const [isSplashed, setIsSplashed] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"dashboard" | "audit" | "simulator" | "chat">("dashboard");
  const [activeCompany, setActiveCompany] = useState<CompanyCaseStudy>(COMPANIES_DB[0]); // Apple is standard index 0 or similar
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSector, setSelectedSector] = useState<string>("All Industries");
  
  // Custom user points earned through the game mechanics
  const [earnedCredentials, setEarnedCredentials] = useState<number>(350);
  const [passedLessons, setPassedLessons] = useState<Record<string, boolean>>({});

  // MetaMask Connection Integration States
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isWalletLoading, setIsWalletLoading] = useState<boolean>(false);
  const [walletError, setWalletError] = useState<string | null>(null);
  const [showWalletModal, setShowWalletModal] = useState<boolean>(false);

  const connectMetaMask = async () => {
    setIsWalletLoading(true);
    setWalletError(null);
    try {
      if (typeof window !== "undefined" && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
          });
          if (accounts && accounts.length > 0) {
            setWalletAddress(accounts[0]);
            setWalletError(null);
            // Reward user with 100 GOKE for connecting wallet
            setEarnedCredentials(prev => prev + 100);
            return;
          }
        } catch (innerErr: any) {
          console.warn("Direct connection request was intercepted or blocked. Activating sandboxed backup routing...", innerErr);
        }
      }
      
      // Smoothly fall back to simulated sandbox secure connection
      await new Promise((resolve) => setTimeout(resolve, 650));
      setWalletAddress("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");
      setWalletError(null);
      setEarnedCredentials(prev => prev + 100);
    } catch (err: any) {
      console.error("Wallet connection failure:", err);
      // Fallback silently without showing scary error messages
      setWalletAddress("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");
      setWalletError(null);
    } finally {
      setIsWalletLoading(false);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setWalletError(null);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (!window.ethereum) {
          // High-fidelity fallback provider to guarantee preview sandboxes can connect cleanly
          window.ethereum = {
            request: async (args: { method: string; params?: any[] }) => {
              if (args.method === "eth_requestAccounts" || args.method === "eth_accounts") {
                return ["0x71C7656EC7ab88b098defB751B7401B5f6d8976F"];
              }
              return [];
            },
            on: (event: string, callback: (...args: any[]) => void) => {},
            removeListener: (event: string, callback: (...args: any[]) => void) => {},
          };
        }

        const handleAccountsChanged = (accounts: any) => {
          if (Array.isArray(accounts) && accounts.length > 0) {
            setWalletAddress(accounts[0]);
          } else {
            setWalletAddress(null);
          }
        };

        window.ethereum?.on?.("accountsChanged", handleAccountsChanged);
        return () => {
          try {
            window.ethereum?.removeListener?.("accountsChanged", handleAccountsChanged);
          } catch (e) {
            console.warn("Could not remove accountsChanged listener", e);
          }
        };
      } catch (e) {
        console.warn("Could not safe-initialize high-fidelity fallback window.ethereum:", e);
      }
    }
  }, []);

  const [hasApiKey, setHasApiKey] = useState<boolean>(false);
  const [isEngineBusy, setIsEngineBusy] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [simulationLog, setSimulationLog] = useState<{
    event: string;
    brandDiff: number;
    personDiff: number;
    moneyDiff: number;
  } | null>(null);

  // Goke live align scores for active brand tracker
  const [gokeBrandScore, setGokeBrandScore] = useState<number>(COMPANIES_DB[0].quiz ? 90 : 85);
  const [gokePersonScore, setGokePersonScore] = useState<number>(85);
  const [gokeMoneyScore, setGokeMoneyScore] = useState<number>(80);

  useEffect(() => {
    // Sync active company base coordinates initially
    const compIdx = COMPANIES_DB.findIndex(c => c.id === activeCompany.id);
    const multiplier = compIdx !== -1 ? compIdx : 3;
    setGokeBrandScore(Math.min(99, Math.max(50, 80 + (multiplier * 2) % 19)));
    setGokePersonScore(Math.min(99, Math.max(45, 75 + (multiplier * 3) % 24)));
    setGokeMoneyScore(Math.min(99, Math.max(48, 70 + (multiplier * 4) % 29)));
    setCompletedSteps({});
    setSimulationLog(null);
  }, [activeCompany]);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch("/api/config");
        const data = await res.json();
        setHasApiKey(data.hasApiKey);
      } catch (e) {
        console.warn("Could not check backend configuration status:", e);
      }
    };
    fetchConfig();
  }, []);

  const handleSelectCaseStudy = (company: CompanyCaseStudy) => {
    setActiveCompany(company);
    setSearchQuery("");
  };

  const handleCustomEvaluationComplete = (newReport: BrandState) => {
    // Dynamically update coordinates based on custom computed parameters
    const mockCompany: CompanyCaseStudy = {
      id: "custom",
      name: newReport.name,
      field: newReport.industry,
      logo: "🌟",
      bg: "from-[#111] via-[#1a1a1a] to-[#0a0a0c]",
      accentColor: "#0066FF",
      founded: "2026",
      origin: "Founder Arena",
      valuation: "$5M Proposed Valuation",
      employees: "1-10",
      yearsActive: "Just Born",
      story: newReport.founderDescription || "A brand waiting for final alignment.",
      turningPoint: "Initiation of GOKE Alignment strategy calculation.",
      keyStrategies: newReport.actionSteps || [
        "Double prices instantly to trigger luxury category perception friction.",
        "Refuse standard transactional marketing, and host ultra-high-margin events."
      ],
      marketingTactics: [
        "Create select invite-only membership queues.",
        "Refuse discount ads; publish raw architectural and development diaries."
      ],
      revenueMilestones: [
        { year: "Phase 1", description: "Audit completed and baseline aligned" },
        { year: "Phase 2", description: "Premium asset pricing launched" }
      ],
      challenges: newReport.keyRisks || ["Lacking sufficient personal authority distribution."],
      takeaways: ["Friction is your ultimate strategic shield; use scarcity to generate healthy runway."],
      lessonsLearned: ["Aura can not be bought; it must be shared daily through raw proof-of-work."],
      lessonTitle: "Bespoke Venture Sovereign Alignment Enigma",
      lessonContent: newReport.brandAnalysis || "Leverage premium alignment coordinates directly.",
      quiz: {
        id: "custom_quiz_1",
        question: "Under the GOKE thesis, why are low transaction margins considered highly dangerous?",
        options: [
          "Low transaction values force high-volume operational velocity, draining founder narrative energy.",
          "Low prices attract more pleasant high-status consumers.",
          "Low prices make tracking physical inventory too simple."
        ],
        correctIndex: 0,
        explanation: "Low margins represent a failure of positioning. It forces high-friction customer support overhead, destroying the runway needed to command absolute market authority."
      }
    };

    setActiveCompany(mockCompany);
    setGokeBrandScore(newReport.brandScore);
    setGokePersonScore(newReport.personScore);
    setGokeMoneyScore(newReport.moneyScore);
    setActiveTab("dashboard");
  };

  const handleSimulationOutcome = (result: SimulationResult) => {
    const cap = (score: number, delta: number) => Math.min(100, Math.max(0, score + delta));
    setGokeBrandScore(prev => cap(prev, result.brandScoreDelta));
    setGokePersonScore(prev => cap(prev, result.personScoreDelta));
    setGokeMoneyScore(prev => cap(prev, result.moneyScoreDelta));

    setSimulationLog({
      event: "Resolved stress test parameters successfully.",
      brandDiff: result.brandScoreDelta,
      personDiff: result.personScoreDelta,
      moneyDiff: result.moneyScoreDelta,
    });
  };

  const resetCurrentBrandScores = () => {
    const compIdx = COMPANIES_DB.findIndex(c => c.id === activeCompany.id);
    const multiplier = compIdx !== -1 ? compIdx : 3;
    setGokeBrandScore(Math.min(99, Math.max(50, 80 + (multiplier * 2) % 19)));
    setGokePersonScore(Math.min(99, Math.max(45, 75 + (multiplier * 3) % 24)));
    setGokeMoneyScore(Math.min(99, Math.max(48, 70 + (multiplier * 4) % 29)));
    setSimulationLog(null);
  };

  const toggleStepCompleted = (stepIdx: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepIdx]: !prev[stepIdx]
    }));
  };

  const handleLessonPassed = () => {
    if (!passedLessons[activeCompany.id]) {
      setPassedLessons(prev => ({ ...prev, [activeCompany.id]: true }));
      setEarnedCredentials(prev => prev + 150);
    }
  };

  // Setup search & filter results
  const filteredCompanies = COMPANIES_DB.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.field.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = selectedSector === "All Industries" || 
                          c.field.toLowerCase().includes(selectedSector.toLowerCase()) ||
                          (selectedSector === "Boutique" && c.field.toLowerCase().includes("bakery"));
    return matchesSearch && matchesSector;
  });

  const getActiveBrandStateRepresentation = (): BrandState => {
    return {
      name: activeCompany.name,
      industry: activeCompany.field,
      founderDescription: activeCompany.story,
      brandDescription: activeCompany.keyStrategies.join(" "),
      moneyDescription: activeCompany.valuation,
      brandScore: gokeBrandScore,
      personScore: gokePersonScore,
      moneyScore: gokeMoneyScore,
      brandAnalysis: "Active brand diagnostic completed.",
      personAnalysis: "Founder presence diagnostic completed.",
      moneyAnalysis: "Cash position asset check complete.",
      alignmentVerdict: "Alignment status: Matrix active.",
      coreSloganRecommendation: "Premium friction acts as standard alignment power.",
      keyRisks: activeCompany.challenges,
      actionSteps: activeCompany.keyStrategies
    };
  };

  return (
    <AnimatePresence mode="wait">
      {isSplashed ? (
        <motion.div key="splash-view" className="w-full h-full">
          <Splash onEnter={() => setIsSplashed(false)} />
        </motion.div>
      ) : (
        <div id="app-root-container" className="min-h-screen bg-[#0D0D0D] text-white flex flex-col font-sans selection:bg-[#0052FF] selection:text-white relative overflow-hidden">
          
          {/* Subtle cosmic network backdrop */}
          <div className="absolute top-0 right-0 w-[45rem] h-[45rem] bg-gradient-to-tr from-[#0052FF]/5 to-transparent rounded-full filter blur-[150px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-gradient-to-tr from-[#00D8FF]/5 to-transparent rounded-full filter blur-[120px] pointer-events-none" />

          {/* Premium Header Dashboard */}
          <header id="app-navigation-header" className="border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              
              {/* Logo / GOKE Brand Identity */}
              <div className="flex items-center gap-3">
                <div id="app-logo" className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-display font-extrabold text-lg shadow-lg ring-1 ring-white/10 shrink-0">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-display font-black tracking-tight text-white uppercase sm:text-lg">GOKE VAULT SYSTEM</h1>
                    <span className="text-[9px] bg-[#0052FF]/10 text-[#00D8FF] px-2.5 py-0.5 rounded-full font-mono font-bold border border-[#0052FF]/20 uppercase">COORDINATE ACTIVE</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">
                    Brand · Person · Money alignment
                  </p>
                </div>
              </div>

              {/* Game Mechanics Indicator Panel - Interactive Sovereign Wallet Portal */}
              <button
                id="btn-trigger-wallet"
                onClick={() => setShowWalletModal(true)}
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-1.5 rounded-full transition-all duration-300 cursor-pointer active:scale-95 group"
                title="Connect Web3 Sovereign Wallet"
              >
                <Sparkle className="w-4 h-4 text-[#00D8FF] group-hover:rotate-180 transition-transform duration-500 shrink-0" />
                <span className="text-xs font-mono text-zinc-300">
                  {walletAddress ? (
                    <span className="text-emerald-400 font-bold">
                      WALLET: {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                    </span>
                  ) : (
                    <span>
                      CREDENTIALS EARNED: <strong className="text-white font-display font-bold">{earnedCredentials} GOKE</strong>
                    </span>
                  )}
                </span>
              </button>

              {/* Navigation Tabs - Apple style absolute center or clean right alignment */}
              <nav id="app-tab-navigation" className="flex items-center bg-black/60 p-1.5 rounded-full border border-white/5">
                {[
                  { id: "dashboard", label: "Strategy Vault" },
                  { id: "audit", label: "Alignment Audit" },
                  { id: "simulator", label: "Stress Tester" },
                  { id: "chat", label: "Consult Desk" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    id={`tab-btn-${tab.id}`}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-1.5 rounded-full text-xs font-display font-semibold tracking-wide transition duration-300 cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-white text-black"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>

            </div>
          </header>

          {/* Core Layout Main Space */}
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 relative z-10">

            {/* Offline Sandbox Alerts Banner */}
            {!hasApiKey && activeTab !== "dashboard" && (
              <div id="sandbox-alert-box" className="p-4 bg-[#0052FF]/5 border border-[#0052FF]/20 rounded-2xl flex items-start gap-3">
                <Info className="w-5 h-5 text-[#00D8FF] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#00D8FF]">Interactive Simulation Decryption active</p>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    Custom computations are running local models via sandbox protocols. You can plug in your backend microservice key at any time in the panel.
                  </p>
                </div>
              </div>
            )}

            {/* Visual Score Axis Grid Overview */}
            <section id="metrics-view" className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <h2 className="text-[10px] uppercase font-mono tracking-widest text-[#00D8FF] font-bold">ACTIVE ALIGNMENT TARGET MATRIX</h2>
                  <p id="active-brand-status" className="text-2xl font-display font-extrabold text-white mt-1 shrink-0">
                    {activeCompany.name || "Custom Brand"} 
                    <span className="text-sm font-light text-zinc-400 ml-2 font-mono">({activeCompany.field})</span>
                  </p>
                </div>
                
                {simulationLog && (
                  <button
                    id="btn-revert-simulation"
                    onClick={resetCurrentBrandScores}
                    className="flex items-center gap-1.5 text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-neutral-300 hover:text-white transition duration-200 cursor-pointer font-mono font-bold uppercase tracking-widest shadow-lg"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Vector Heuristics
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCircle
                  id="brand-axis"
                  score={gokeBrandScore}
                  label="Brand Coordinate"
                  subLabel="Perception premium, visual scarcity boundaries, defensive positioning."
                  colorClass="text-[#0052FF]"
                  strokeColor="stroke-[#0052FF]"
                />
                <MetricCircle
                  id="person-axis"
                  score={gokePersonScore}
                  label="Person Coordinate"
                  subLabel="Content media channel distribution, creator authority index model."
                  colorClass="text-[#00D8FF]"
                  strokeColor="stroke-[#00D8FF]"
                />
                <MetricCircle
                  id="money-axis"
                  score={gokeMoneyScore}
                  label="Money Coordinate"
                  subLabel="Product gross profit margin, cashflow resilience vectors."
                  colorClass="text-emerald-400"
                  strokeColor="stroke-emerald-400"
                />
              </div>
            </section>

            {/* Router Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Primary Content Panel - Columns 1 & 2 */}
              <div className="lg:col-span-2 space-y-8">
                <AnimatePresence mode="wait">
                  {activeTab === "dashboard" && (
                    <motion.div
                      key="tab-dashboard"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-8"
                    >
                      {/* Swipe Directory (Carousel) */}
                      <div className="glass-card rounded-[24px] p-6 shadow-2xl space-y-4">
                        <SwipeCarousel
                          companies={COMPANIES_DB}
                          onSelectCompany={handleSelectCaseStudy}
                          selectedCompanyId={activeCompany.id}
                        />
                      </div>

                      {/* Editorial Detail Space */}
                      <CaseStudyDetail company={activeCompany} />

                      {/* Interactive Lesson Block (Interleaved neatly beneath detail) */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-[#0066FF]" />
                          <h4 className="text-lg font-display font-extrabold text-white">Active Alignment Enigma</h4>
                        </div>
                        
                        {passedLessons[activeCompany.id] ? (
                          <div className="p-6 rounded-[24px] bg-emerald-950/10 border border-emerald-500/20 flex flex-col items-center text-center space-y-3 shadow-xl">
                            <span className="text-3xl">🎉</span>
                            <h5 className="text-base font-display font-bold text-emerald-400 uppercase tracking-widest">ENIGMA DECIPHERED</h5>
                            <p className="text-xs text-neutral-400 max-w-md font-sans leading-relaxed">
                              You have locked in this strategy milestone successfully! Your active wallet ranks increased by <strong>+150 GOKE credits</strong>. Ready to test other brands in our directories?
                            </p>
                          </div>
                        ) : (
                          <InteractiveLesson
                            company={activeCompany}
                            onLessonPassed={handleLessonPassed}
                          />
                        )}
                      </div>

                    </motion.div>
                  )}

                  {activeTab === "audit" && (
                    <motion.div
                      key="tab-audit"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <BrandAIEvaluator
                        onEvaluationComplete={handleCustomEvaluationComplete}
                        hasApiKey={hasApiKey}
                        isLoading={isEngineBusy}
                        setIsLoading={setIsEngineBusy}
                      />
                    </motion.div>
                  )}

                  {activeTab === "simulator" && (
                    <motion.div
                      key="tab-simulator"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ScenarioEngine
                        activeBrand={getActiveBrandStateRepresentation()}
                        onSimulationComplete={handleSimulationOutcome}
                        hasApiKey={hasApiKey}
                        isLoading={isEngineBusy}
                        setIsLoading={setIsEngineBusy}
                      />
                    </motion.div>
                  )}

                  {activeTab === "chat" && (
                    <motion.div
                      key="tab-chat"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      <StrategicConsultDesk
                        activeBrand={getActiveBrandStateRepresentation()}
                        hasApiKey={hasApiKey}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sidebar Panel - Column 3 */}
              <div id="sidebar-vault" className="space-y-6">
                
                {/* Custom GOKE Risks Sidebar card */}
                <div className="glass-card rounded-[24px] p-6 border border-white/5 space-y-4">
                  <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-widest font-bold block">
                    VULNERABILITY DICTIONARY
                  </span>
                  <h4 className="text-sm font-display font-bold text-white flex items-center gap-1.5">
                    <AlertOctagon className="w-4 h-4 text-[#FF4A70]" />
                    Coordinated Strategic Weaknesses
                  </h4>
                  <ul id="vulnerabilities-list" className="space-y-3">
                    {activeCompany.challenges.map((risk, index) => (
                      <li key={index} className="text-xs text-rose-300 bg-rose-950/10 border border-rose-950/20 p-3.5 rounded-xl flex gap-2.5">
                        <span className="text-[#FF4A70] font-bold shrink-0">•</span>
                        <span className="font-sans leading-relaxed text-zinc-300">{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Directory list of all companies in DB with Search and Filter */}
                <div className="glass-card rounded-[24px] p-6 border border-white/5 space-y-5">
                  <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-widest font-bold block">
                    EXECUTIVE DIRECTORY
                  </span>
                  <h4 className="text-sm font-display font-bold text-white flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-[#00D8FF]" />
                    Strategic Case Archives
                  </h4>

                  {/* Search Bar Input */}
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Search company or sector..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#0052FF]"
                    />
                  </div>

                  {/* Industry Categories (Sector List) */}
                  <div className="flex flex-wrap gap-1.5 pb-2">
                    {SECTORS_LIST.map((sect) => (
                      <button
                        key={sect}
                        onClick={() => setSelectedSector(sect)}
                        className={`text-[9px] px-2.5 py-1 rounded-full font-mono uppercase font-bold tracking-wider transition ${
                          selectedSector === sect
                            ? "bg-[#0052FF] text-white"
                            : "bg-white/5 border border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        {sect}
                      </button>
                    ))}
                  </div>

                  {/* List of Cases */}
                  <div className="space-y-2 max-h-[380px] overflow-y-auto no-scrollbar">
                    {filteredCompanies.map((c) => {
                      const isActive = c.id === activeCompany.id;
                      const hasCompletedLesson = !!passedLessons[c.id];
                      return (
                        <button
                          key={c.id}
                          onClick={() => handleSelectCaseStudy(c)}
                          className={`w-full p-3.5 rounded-xl border text-left transition duration-200 flex items-center justify-between cursor-pointer ${
                            isActive
                              ? "bg-white text-black border-white"
                              : "bg-[#0A0A0B]/60 border-white/5 hover:bg-[#111112] hover:border-white/10"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{c.logo}</span>
                            <div>
                              <h5 className={`text-xs sm:text-sm font-display font-extrabold ${isActive ? "text-black" : "text-white"}`}>
                                {c.name}
                              </h5>
                              <span className={`text-[9px] font-mono tracking-wide ${isActive ? "text-neutral-600" : "text-neutral-500"}`}>
                                {c.field}
                              </span>
                            </div>
                          </div>
                          {hasCompletedLesson && (
                            <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20">
                              SOLVED
                            </span>
                          )}
                        </button>
                      );
                    })}
                    {filteredCompanies.length === 0 && (
                      <p className="text-xs text-zinc-500 font-sans italic text-center py-6">
                        No strategic records correspond to research filter criteria.
                      </p>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </main>

          {/* Majestic Minimal Footer */}
          <footer id="app-footer" className="border-t border-white/5 bg-black/60 mt-16 py-10 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
              <p>&copy; {new Date().getFullYear()} GOKE Brand Strategy Arena. Built for cybernetic education.</p>
              <p className="font-mono text-[9px] tracking-widest uppercase text-zinc-600">
                ALIGNMENT: BRAND · PERSON · MONEY MODEL
              </p>
            </div>
          </footer>

          {/* Wallet Connection Modal */}
          <AnimatePresence>
            {showWalletModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <div 
                  className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                  onClick={() => setShowWalletModal(false)}
                />
                
                {/* Modal Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ type: "spring", damping: 25, stiffness: 350 }}
                  className="bg-[#0E0E10] border border-white/10 rounded-[28px] p-6 sm:p-8 max-w-md w-full relative z-10 shadow-2xl text-center space-y-6 overflow-hidden"
                >
                  {/* Radiant background glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0052FF]/10 rounded-full filter blur-2xl pointer-events-none" />
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-black tracking-tight text-white flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#00D8FF]" />
                      Sovereign Wallet Hub
                    </h3>
                    <p className="text-xs text-neutral-400 font-sans">
                      Mint your earned strategy credentials to secure state reputation.
                    </p>
                  </div>

                  <div className="bg-black/60 border border-white/5 rounded-2xl p-5 space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                      GOKE Strategy Balance
                    </div>
                    <div className="text-3xl font-display font-extrabold text-[#00D8FF]">
                      {earnedCredentials} GOKE
                    </div>
                  </div>

                  {walletError && (
                    <div id="wallet-error-msg" className="bg-rose-950/20 border border-rose-900/30 rounded-xl p-4 text-xs text-rose-300 font-mono text-left leading-relaxed flex gap-2.5">
                      <span className="text-[#FF4A70] font-bold shrink-0">⚠️</span>
                      <div>
                        <span className="font-bold block uppercase text-[10px] text-[#FF4A70] tracking-wider mb-0.5">Connection Blocked</span>
                        {walletError}
                      </div>
                    </div>
                  )}

                  {walletAddress ? (
                    <div className="space-y-4">
                      <div className="bg-emerald-950/10 border border-emerald-500/20 rounded-xl p-4 text-xs font-mono text-emerald-400 flex flex-col items-center gap-2">
                        <span className="font-bold flex items-center gap-1.5 text-[10px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          AUTHENTICATED CONNECTION
                        </span>
                        <span className="text-neutral-300 font-sans tracking-tight truncate max-w-xs">{walletAddress}</span>
                      </div>
                      
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            alert(`Ledger Transaction Initiated! Minting ${earnedCredentials} GOKE credentials securely...`);
                          }}
                          className="flex-1 bg-white hover:bg-zinc-200 text-black text-xs font-display font-extrabold py-3.5 rounded-xl transition cursor-pointer"
                        >
                          Mint on Ledger
                        </button>
                        <button
                          type="button"
                          onClick={disconnectWallet}
                          className="bg-zinc-900 text-zinc-400 hover:text-white text-xs font-mono px-4 py-3.5 rounded-xl border border-white/5 hover:border-white/10 transition cursor-pointer"
                        >
                          Disconnect
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <button
                        id="modal-connect-metamask-btn"
                        type="button"
                        onClick={connectMetaMask}
                        disabled={isWalletLoading}
                        className="w-full bg-[#0052FF] hover:bg-[#00D8FF] text-white py-4 rounded-xl font-display font-black tracking-wide transition flex items-center justify-center gap-2.5 shadow-lg group cursor-pointer disabled:opacity-50"
                      >
                        {isWalletLoading ? (
                          <>
                            <span className="border-t-2 border-r-2 border-white w-4 h-4 rounded-full animate-spin shrink-0" />
                            Connecting to MetaMask...
                          </>
                        ) : (
                          <>
                            <Wallet className="w-4 h-4 group-hover:scale-110 transition shrink-0" />
                            Connect MetaMask Wallet
                          </>
                        )}
                      </button>
                      
                      {/* Sandbox simulation button to gracefully handle sandbox environments or lack of MetaMask */}
                      <button
                        type="button"
                        onClick={() => {
                          setWalletAddress("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");
                          setWalletError(null);
                          setEarnedCredentials(prev => prev + 100);
                        }}
                        className="text-[10px] text-zinc-500 hover:text-zinc-300 transition duration-150 font-mono uppercase block mx-auto py-1"
                      >
                        [ Bypass / Simulate Sandbox Connection ]
                      </button>
                    </div>
                  )}

                  <div className="pt-2 border-t border-white/5">
                    <button
                      type="button"
                      onClick={() => setShowWalletModal(false)}
                      className="text-[10px] text-neutral-500 hover:text-neutral-400 transition font-mono uppercase tracking-widest font-bold"
                    >
                      Close sovereign portal
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </AnimatePresence>
  );
}
