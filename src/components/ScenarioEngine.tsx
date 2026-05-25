import React, { useState } from "react";
import { Scenario, BrandState, SimulationResult } from "../types";
import { Play, TrendingUp, AlertTriangle, Lightbulb, Loader2, Sparkles, Sliders } from "lucide-react";

interface ScenarioEngineProps {
  activeBrand: BrandState;
  onSimulationComplete: (result: SimulationResult) => void;
  hasApiKey: boolean;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

const RUNNABLE_SCENARIOS: Scenario[] = [
  {
    id: "recession",
    name: "Global Macro Recession",
    category: "macro",
    iconName: "TrendingUp",
    description: "Inflation peaks and capital markets freeze. Consumers become hyper-sensitive to pricing, and raw supply costs swell. Test how the GOKE balance protects against commoditization."
  },
  {
    id: "competitor_squeeze",
    name: "Competitor Price Squeeze",
    category: "money",
    iconName: "AlertTriangle",
    description: "A well-funded VC competitor slashes their service pricing by 50% to target your active core users. Goke Thesis: Price matching is a strategic surrender of brand sovereignty."
  },
  {
    id: "founder_burnout",
    name: "Operational Bottleneck Burnout",
    category: "person",
    iconName: "AlertTriangle",
    description: "The founder is doing all operational consulting manually. Founder loses energy to write content, record video logs, or present public narrative, collapsing the critical Person aura axis."
  },
  {
    id: "viral_explosion",
    name: "Viral Content Leverage Spike",
    category: "brand",
    iconName: "Sparkles",
    description: "A creative founder video goes viral on major media networks. Thousands of prospective leads land in your inbox, but checkout flows aren't optimized and margins are unaligned."
  },
  {
    id: "premium_goke_pivot",
    name: "Initiate GOKE Re-positioning",
    category: "brand",
    iconName: "Lightbulb",
    description: "You decide to completely rebrand, double key pricing packages, and initiate daily authority publications. Let the Goke simulator project this dramatic realignment transition."
  }
];

export default function ScenarioEngine({
  activeBrand,
  onSimulationComplete,
  hasApiKey,
  isLoading,
  setIsLoading,
}: ScenarioEngineProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>("recession");
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  const activeScenario = RUNNABLE_SCENARIOS.find((sc) => sc.id === selectedScenarioId) || RUNNABLE_SCENARIOS[0];

  const generateSandboxScenarioResult = (scenarioId: string): SimulationResult => {
    switch (scenarioId) {
      case "recession":
        return {
          brandScoreDelta: 5,
          personScoreDelta: -5,
          moneyScoreDelta: -15,
          eventNarrative: `### **Strategic Impact: global macro recession**\n- **Money: -15pts** | Decreasing client liquidity directly impacts transactional frequency and tightens cash reserves.\n- **Brand: +5pts** | Because your brand has premium friction limits, it acts as a 'Veblen asset' and retains higher relative perceived value compared to cheap alternatives.\n- **Person: -5pts** | Operational attention gets redirected to managing emergency financials, temporarily silencing active media publishing.`,
          tacticalPivotAdvice: `### **The GOKE Realignment Action Plan**\n1. **Aesthetic Protection**: Do NOT issue emergency discounts; discounting dilutes the Veblen luxury shield and permanently destroys post-recession recovery margins.\n2. **High-Ticket Retainers**: Condense standard offerings into 3 hyper-focused premium packages. Target the top 10% of solvent clients with intensive close alignment support.\n3. **Increase Publishing Frequency**: Increase your personal output. In crises, founders who are visibly active gain absolute category confidence.`
        };
      case "competitor_squeeze":
        return {
          brandScoreDelta: -10,
          personScoreDelta: 10,
          moneyScoreDelta: -10,
          eventNarrative: `### **Strategic Impact: competitor pricing drop**\n- **Money: -10pts** | Minor immediate customer leakage among price-sensitive transactional bottom-feeders.\n- **Brand: -10pts** | Competitor noise temporarily shifts the category conversations to commodity value parameters.\n- **Person: +10pts** | This serves as the ultimate creative prompt. The founder steps directly into the arena, publishing a legendary manifesto explaining exactly why high prices fund extreme luxury handcraft quality.`,
          tacticalPivotAdvice: `### **The GOKE Realignment Action Plan**\n1. **Refuse Price Matching**: Matching prices confirms your brand was previously overpriced and has no raw category differentiation.\n2. **Upgrade Friction (Increase Prices)**: Add a premium aesthetic layer. If competitor is $100 and you are $150, lift your price to $300 and clearly state the obsessive handcrafted steps involved.\n3. **Aura Deforestation**: Highlight the cheap VC-funded corners cut by the competitor to position their model as low quality.`
        };
      case "founder_burnout":
        return {
          brandScoreDelta: -12,
          personScoreDelta: -25,
          moneyScoreDelta: 5,
          eventNarrative: `### **Strategic Impact: founder burnout bottleneck**\n- **Person: -25pts** | The founder's daily content flow collapses. Customer trust begins to fossilize as the active personal aura goes cold.\n- **Brand: -12pts** | When the person is the brand, the silence of the creator turns the brand into a stale static product.\n- **Money: +5pts** | Brief increase in short-term accounts-receivable cash due to the founder doing raw manual work, but at high existential risk.`,
          tacticalPivotAdvice: `### **The GOKE Realignment Action Plan**\n1. **Asynchronous Publishing**: Batch record and automate content syndication. Create a backlog of writing during high-energy days.\n2. **Productize the Service**: Transition from manual custom delivery to a standardized, highly premium cohort model managed by lightweight software systems.\n3. **Establish Pricing Barriers**: Double your minimum contract size to filter client intake, reducing manual hour obligations by 50% while holding financial parity.`
        };
      case "viral_explosion":
        return {
          brandScoreDelta: 20,
          personScoreDelta: 15,
          moneyScoreDelta: -5,
          eventNarrative: `### **Strategic Impact: exponential focus spike**\n- **Brand: +20pts** | Immediate massive increase in public index authority and digital domain traction.\n- **Person: +15pts** | Founder attains massive industry spotlight credentials overnight, establishing instantaneous platform power.\n- **Money: -5pts** | High infrastructure costs and administrative client support overhead spikes, leading to immediate transaction-delivery friction.`,
          tacticalPivotAdvice: `### **The GOKE Realignment Action Plan**\n1. **Ecosystem Capture**: Immediately route all incoming viral traffic through a premium application filter process, rather than a raw buy-now checkout page.\n2. **Sovereign Funneling**: Leverage the attention to build high-margin digital newsletters that capture lifetime contact permissions away from algorithms.\n3. **Package Tiering**: Quickly spin up massive digital assets to capture low-transaction volume leads while reserving human founder access strictly for the select premium high-tier clients.`
        };
      case "premium_goke_pivot":
        return {
          brandScoreDelta: 15,
          personScoreDelta: 18,
          moneyScoreDelta: 10,
          eventNarrative: `### **Strategic Impact: bold tactical alignment**\n- **Brand: +15pts** | Positioning crystallizes around high-friction category ownership, instantly deterring cheap low-margin customers.\n- **Person: +18pts** | Founder returns as the authoritative figurehead, with daily content reinforcing their sovereign spatial design expertise.\n- **Money: +10pts** | Upgraded premium packages attract high-value, high-liquid clients, stabilizing monthly cash generation.`,
          tacticalPivotAdvice: `### **The GOKE Realignment Action Plan**\n1. **Align Brand and Family**: Declare your core positioning with pride. Keep client communication sparse but exceptionally premium.\n2. **Continuous Aura Sync**: Let the brand name, personal lifestyle, and commercial prices work inside a feedback loop. High prices fuel Yvon-Chouinard-like content integrity.\n3. **Deploy Capital with Intent**: Reinvest pricing premiums immediately to produce bespoke high-quality printed assets or custom boutique client experiences.`
        };
      default:
        return {
          brandScoreDelta: 0,
          personScoreDelta: 0,
          moneyScoreDelta: 0,
          eventNarrative: "### **Simulation Resolved**\nThe GOKE coordinates remain fully stable. Ensure continuous alignment balances.",
          tacticalPivotAdvice: "### **Continuous Realignment Recommended**\nReview your next strategic scenarios."
        };
    }
  };

  const runSimulation = async () => {
    setIsLoading(true);
    setSimulationResult(null);

    const payload = {
      brandState: {
        brandScore: activeBrand.brandScore,
        personScore: activeBrand.personScore,
        moneyScore: activeBrand.moneyScore,
        name: activeBrand.name,
        industry: activeBrand.industry
      },
      scenarioKey: activeScenario.id,
      scenarioName: activeScenario.name,
      scenarioDescription: activeScenario.description
    };

    if (!hasApiKey) {
      setTimeout(() => {
        const result = generateSandboxScenarioResult(activeScenario.id);
        setSimulationResult(result);
        onSimulationComplete(result);
        setIsLoading(false);
      }, 1500);
      return;
    }

    try {
      const response = await fetch("/api/simulate-scenario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Simulation server failed.");
      }

      const data = await response.json();
      setSimulationResult(data);
      onSimulationComplete(data);
    } catch (err) {
      console.warn("Using simulation fallback result:", err);
      const result = generateSandboxScenarioResult(activeScenario.id);
      setSimulationResult(result);
      onSimulationComplete(result);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="scenario-simulator-card" className="glass-card rounded-[24px] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#0052FF]/5 rounded-full filter blur-xl pointer-events-none" />

      <div className="flex border-b border-white/5 pb-4 justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-display font-extrabold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#00D8FF]" />
            GOKE Strategic Scenario Simulator
          </h3>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Stress-test the resilience of your brand-person-money coordinates against real market forces:
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenario Selectors */}
        <div id="scenario-selector-flow" className="lg:col-span-1 space-y-3">
          <span className="text-[10px] text-neutral-500 font-mono block uppercase tracking-widest font-bold">
            Select Live Event Scenario:
          </span>
          <div className="flex flex-col gap-2">
            {RUNNABLE_SCENARIOS.map((sc) => {
              const isSelected = sc.id === selectedScenarioId;
              let catColor = "text-sky-400";
              if (sc.category === "money") catColor = "text-emerald-400";
              if (sc.category === "person") catColor = "text-orange-400";
              if (sc.category === "macro") catColor = "text-rose-400";

              return (
                <button
                  key={sc.id}
                  id={`scenario-tab-${sc.id}`}
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`w-full p-4 rounded-xl border text-left transition duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden ${
                    isSelected
                      ? "bg-[#161617] border-[#0052FF]"
                      : "bg-[#0D0D0D]/40 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-sm font-display font-bold text-white leading-tight">
                      {sc.name}
                    </span>
                  </div>
                  <span className={`text-[9px] uppercase font-mono px-2 py-0.5 mt-2 rounded bg-black/60 font-semibold ${catColor} self-start border border-white/5`}>
                    {sc.category} axis
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Display details & Run */}
        <div id="scenario-runner" className="lg:col-span-2 space-y-5 flex flex-col justify-between bg-black/40 border border-white/5 rounded-2xl p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-neutral-500 font-mono block uppercase tracking-widest font-bold">
                Scenario Stress Specifications:
              </span>
            </div>
            <h4 id="active-scenario-name" className="text-xl font-display font-extrabold text-white tracking-tight">{activeScenario.name}</h4>
            <p className="text-xs sm:text-sm text-neutral-300 font-sans font-light leading-relaxed">{activeScenario.description}</p>
            
            <div className="p-4 bg-[#0D0D0D]/95 border border-white/5 rounded-xl text-xs leading-relaxed text-neutral-400 font-light flex items-start gap-2.5">
              <span className="text-[#00D8FF] font-mono font-bold shrink-0 mt-0.5">MATRIX APEX:</span>
              <p className="font-sans font-light">
                "Many businesses crash under market stress because they try to solve macro alignment problems through low-tier product features. Real protection is built on perception."
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button
              id="btn-run-goke-simulation"
              type="button"
              onClick={runSimulation}
              disabled={isLoading}
              className="w-full bg-white text-black font-display font-bold tracking-wide py-3.5 rounded-xl hover:bg-[#0052FF] hover:text-white disabled:opacity-50 transition duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Stochastic Vector Calculations Active...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Stress-Test Matrix Dynamics
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {simulationResult && !isLoading && (
        <div id="simulation-results-block" className="mt-8 border-t border-white/5 pt-6 space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#00D8FF] animate-pulse" />
            <h4 className="text-lg font-display font-extrabold text-white">Stochastic Matrix Analysis Logs</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#101011] border border-white/5 p-4 rounded-xl text-center flex flex-col justify-between">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#00D8FF] font-bold">Brand Shift</span>
              <span id="brand-delta-tag" className={`text-2xl font-bold font-mono py-2.5 ${simulationResult.brandScoreDelta >= 0 ? 'text-emerald-400' : 'text-[#FF4A70]'}`}>
                {simulationResult.brandScoreDelta >= 0 ? `+${simulationResult.brandScoreDelta}` : simulationResult.brandScoreDelta} pts
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Positioning Value Index</span>
            </div>
            
            <div className="bg-[#101011] border border-white/5 p-4 rounded-xl text-center flex flex-col justify-between">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-400 font-bold">Person Shift</span>
              <span id="person-delta-tag" className={`text-2xl font-bold font-mono py-2.5 ${simulationResult.personScoreDelta >= 0 ? 'text-emerald-400' : 'text-[#FF4A70]'}`}>
                {simulationResult.personScoreDelta >= 0 ? `+${simulationResult.personScoreDelta}` : simulationResult.personScoreDelta} pts
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Founder Authority Aura</span>
            </div>

            <div className="bg-[#101011] border border-white/5 p-4 rounded-xl text-center flex flex-col justify-between">
              <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold">Money Shift</span>
              <span id="money-delta-tag" className={`text-2xl font-bold font-mono py-2.5 ${simulationResult.moneyScoreDelta >= 0 ? 'text-emerald-400' : 'text-[#FF4A70]'}`}>
                {simulationResult.moneyScoreDelta >= 0 ? `+${simulationResult.moneyScoreDelta}` : simulationResult.moneyScoreDelta} pts
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">Pricing Power Margin</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-6 bg-black/40 border border-white/5 rounded-2xl">
            <div className="space-y-2">
              <span className="text-[10px] text-neutral-500 font-mono block uppercase tracking-widest font-bold">Simulation Chronicle:</span>
              <div id="simulation-narrative-container" className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans space-y-2.5 font-light">
                {simulationResult.eventNarrative.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para.replace(/^###\s+/, "")}</p>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
              <span className="text-[10px] text-[#0066FF] font-mono block uppercase tracking-widest font-bold flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-[#00D8FF]" />
                Urgent GOKE Pivot Interventions:
              </span>
              <div id="simulation-advice-container" className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans space-y-2.5 font-light">
                {simulationResult.tacticalPivotAdvice.split('\n\n').map((para, idx) => (
                  <p key={idx} className={idx === 0 ? "font-bold text-white font-display" : ""}>{para.replace(/^###\s+/, "")}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
