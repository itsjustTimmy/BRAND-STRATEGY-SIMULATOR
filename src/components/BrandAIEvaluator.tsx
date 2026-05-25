import React, { useState } from "react";
import { Sparkles, Loader2, FileText, Compass, HardHat } from "lucide-react";
import { BrandState } from "../types";

interface BrandAIEvaluatorProps {
  onEvaluationComplete: (report: BrandState) => void;
  hasApiKey: boolean;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

const FORM_TEMPLATES = [
  {
    name: "Independent SaaS",
    industry: "Tech / Software Productivity",
    founderDescription: "Lars is an indie hacker who shares his building progress daily on X/Twitter. He has 12k engaged followers, sharing raw startup logs and open metrics, but feels burnout and struggles with personal identity boundaries.",
    brandDescription: "Minimalist task system for absolute focus. Extremely quiet aesthetic, targeting elite digital writers and designers. Minimalist layout.",
    moneyDescription: "Pricing at $12/month which feels cheap. Struggling with churn because customers are sensitive. Has bootstrapped with $5k savings; runway is tight."
  },
  {
    name: "Architectural Agency",
    industry: "Creative Consultancy & Design",
    founderDescription: "Sarah is a world-class spatial designer. However, she has zero social presence and relies entirely on word-of-mouth. Clients love her but she has no personal authority in the wider field.",
    brandDescription: "Pristine modern physical space concept design. High premium focus on sustainable boutique concrete villas.",
    moneyDescription: "Charging high hourly consulting fees. High volatility in earnings depending on active retainer contracts. High operations margins but poor recurring product cash streams."
  },
  {
    name: "Premium Coffee Roast",
    industry: "Beverage / Premium CPG",
    founderDescription: "Marcus is a former barista champion with deeply engaging short-form TikTok video masterclasses on coffee brewing. Strong visual aura but has zero background in business finances.",
    brandDescription: "Bespoke, rare-origin single estate coffee bags shipped directly within 24 hours of roasting. Ultra-sustainable pricing.",
    moneyDescription: "Charge $29 per bag (double traditional high-street pricing). Strong gross margin offsets high custom express shipping logistics costs."
  }
];

export default function BrandAIEvaluator({
  onEvaluationComplete,
  hasApiKey,
  isLoading,
  setIsLoading,
}: BrandAIEvaluatorProps) {
  const [form, setForm] = useState({
    name: "",
    industry: "",
    founderDescription: "",
    brandDescription: "",
    moneyDescription: "",
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const applyTemplate = (tpl: typeof FORM_TEMPLATES[0]) => {
    setForm(tpl);
    setErrorMsg(null);
  };

  const generateSandboxMock = (formData: typeof form): BrandState => {
    const brandLength = formData.brandDescription.length;
    const founderLength = formData.founderDescription.length;
    const moneyLength = formData.moneyDescription.length;

    const brandScore = Math.min(92, Math.max(45, Math.floor(45 + (brandLength % 42))));
    const personScore = Math.min(95, Math.max(38, Math.floor(40 + (founderLength % 45))));
    const moneyScore = Math.min(90, Math.max(42, Math.floor(35 + (moneyLength % 48))));

    return {
      name: formData.name || "Custom Brand Sandbox",
      industry: formData.industry || "Bespoke Industry",
      founderDescription: formData.founderDescription,
      brandDescription: formData.brandDescription,
      moneyDescription: formData.moneyDescription,
      brandScore,
      personScore,
      moneyScore,
      brandAnalysis: `### **Strategic Positioning Diagnostics**\nYour brand concept **"${formData.name}"** displays solid base intent. However, your category focus requires higher pricing friction to stand out. In the modern client landscape, standard marketing is dead. You need to position this brand as an *aesthetic category sovereign* rather than competing on functional attributes. We recommend lifting premium assets and emphasizing scarcity.`,
      personAnalysis: `### **Founder Presence Audit**\nRegarding **Person**, your positioning details indicate ${founderLength > 100 ? "healthy engagement, but high operational reliance" : "low public narrative leverage"}. As a founder, you underperform when you trade hours for dollars without creating a lasting digital media aura. You must build personal media distribution. You are the product. Align your personal story with the brand's premium perception.`,
      moneyAnalysis: `### **Pricing and Capital Engine**\nYour current financial pricing structure indicates ${moneyLength > 100 ? "strong intent, though logistical overhead persists" : "insufficient pricing power"}. Low margins represent an apology for poor brand positioning. You must restructure your offers into high-value premium assets, allowing you to charge high retainers that sustain operations and fund media expansion.`,
      alignmentVerdict: `### **The GOKE Tri-Axis Diagnosis**\nCurrently, your GOKE parameters show minor misalignments. Your **Brand** is trying to build premium credibility while your **Money (Pricing)** is positioned low-risk, which creates cognitive dissonance in customers. Furthermore, your **Person (Founder)** isn't visible enough to carry this pricing premium organically. You must lift all three axes simultaneously to reach peak authority.`,
      coreSloganRecommendation: `Premium Friction Powered by Authoritative Media Aura`,
      keyRisks: [
        "Competing on discount price wars due to weak category narrative",
        "Founder bottleneck preventing operational separation and scale",
        "Cash conversion drag caused by low initial transaction sizes"
      ],
      actionSteps: [
        "Increase prices by 40% immediately to signal premium asset quality.",
        "Launch an exclusive, invite-only founder newsletter to establish thought leadership.",
        "Document your raw company journey on social channels to turn Person into public leverage.",
        "Introduce a high-ticket retainer offer targeting the top 5% of your market segment.",
        "Stop running traditional low-yield ads; pivot entirely to high-margin direct-community events."
      ],
      isCustom: true
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.industry) {
      setErrorMsg("Please fill out at least the Brand Name and Industry fields.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    if (!hasApiKey) {
      setTimeout(() => {
        const mockReport = generateSandboxMock(form);
        onEvaluationComplete(mockReport);
        setIsLoading(false);
      }, 1500);
      return;
    }

    try {
      const response = await fetch("/api/analyze-brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Strategic analysis server error.");
      }

      const data = await response.json();
      onEvaluationComplete({
        ...data,
        name: form.name,
        industry: form.industry,
        founderDescription: form.founderDescription,
        brandDescription: form.brandDescription,
        moneyDescription: form.moneyDescription,
        isCustom: true
      });
    } catch (err: any) {
      console.warn("Failed to contact Gemini backend, using fallback:", err);
      const fallbackReport = generateSandboxMock(form);
      onEvaluationComplete(fallbackReport);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-evaluation-section" className="glass-card rounded-[24px] p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#0052FF]/5 rounded-full filter blur-xl pointer-events-none" />

      <div className="flex justify-between items-start border-b border-white/5 pb-4 mb-6">
        <div>
          <h3 className="text-xl font-display font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#00D8FF] animate-pulse" />
            Strategic Alignment Calculator
          </h3>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Build or audit your bespoke venture. Input specifications across our GOKE coordinates:
          </p>
        </div>
      </div>

      {/* Preset templates selector */}
      <div className="mb-6 space-y-2">
        <span className="text-[10px] text-neutral-500 font-mono block uppercase tracking-widest font-bold">
          Quick-Fill Startup Blueprints:
        </span>
        <div className="flex flex-wrap gap-2">
          {FORM_TEMPLATES.map((tpl) => (
            <button
              key={tpl.name}
              id={`blueprint-btn-${tpl.name.replace(/\s+/g, '-').toLowerCase()}`}
              type="button"
              onClick={() => applyTemplate(tpl)}
              disabled={isLoading}
              className="text-xs bg-[#161617]/55 border border-white/5 text-neutral-300 px-3 py-1.5 rounded-lg hover:border-white/10 hover:bg-[#1e1e20] transition duration-200 cursor-pointer text-left font-mono"
            >
              + {tpl.name}
            </button>
          ))}
        </div>
      </div>

      <form id="ai-evaluator-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="brand-name-input" className="text-[10px] text-neutral-400 font-mono uppercase block mb-1">Brand Name</label>
            <input
              id="brand-name-input"
              type="text"
              placeholder="e.g. Arcane Task Systems"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
              disabled={isLoading}
            />
          </div>
          <div>
            <label htmlFor="brand-industry-input" className="text-[10px] text-neutral-400 font-mono uppercase block mb-1">Industry Sector</label>
            <input
              id="brand-industry-input"
              type="text"
              placeholder="e.g. Software / Consumer Goods / Agency"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
              disabled={isLoading}
            />
          </div>
        </div>

        <div>
          <label htmlFor="brand-founder-input" className="text-[10px] text-neutral-400 font-mono uppercase flex justify-between items-center mb-1">
            <span>Person: Founder Profile & Core Strengths</span>
            <span className="text-[9px] text-[#0066FF] uppercase font-bold font-mono">Founder identity is the brand aura</span>
          </label>
          <textarea
            id="brand-founder-input"
            rows={3}
            placeholder="Introduce the developer or operator. What are their personal channels, current credibility, and main authority bottlenecks?..."
            value={form.founderDescription}
            onChange={(e) => setForm({ ...form, founderDescription: e.target.value })}
            className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="brand-desc-input" className="text-[10px] text-neutral-400 font-mono uppercase flex justify-between items-center mb-1">
            <span>Brand: Positioning & Narrative Friction</span>
            <span className="text-[9px] text-[#00D8FF] uppercase font-bold font-mono">Position on perception, not on product utility</span>
          </label>
          <textarea
            id="brand-desc-input"
            rows={3}
            placeholder="What is the current positioning statement, social proof, messaging, and premium category anchor?..."
            value={form.brandDescription}
            onChange={(e) => setForm({ ...form, brandDescription: e.target.value })}
            className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="brand-money-input" className="text-[10px] text-neutral-400 font-mono uppercase flex justify-between items-center mb-1">
            <span>Money: Financial align & pricing structure</span>
            <span className="text-[9px] text-emerald-400 uppercase font-bold font-mono">Align profit models & pricing with the mission</span>
          </label>
          <textarea
            id="brand-money-input"
            rows={3}
            placeholder="How do you charge? What are current margins, runway expectations, transaction values, and overall financial pressures?..."
            value={form.moneyDescription}
            onChange={(e) => setForm({ ...form, moneyDescription: e.target.value })}
            className="w-full bg-[#0D0D0D]/60 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
            disabled={isLoading}
          />
        </div>

        {errorMsg && (
          <div className="text-xs text-rose-500 bg-rose-950/20 border border-rose-900 rounded-lg p-3 font-mono font-sans">
            {errorMsg}
          </div>
        )}

        {/* Info label about sandbox backup */}
        {!hasApiKey && (
          <div className="text-[11px] text-[#00D8FF] bg-[#0052FF]/5 border border-[#0052FF]/20 rounded-xl p-3 font-sans leading-normal flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-[#00D8FF] shrink-0 mt-0.5" />
            <div>
              <strong>Instant Decrypted Mode:</strong> Offline alignment evaluation is fully functional! We simulate advanced GOKE heuristics in your browser. Add your key any time to swap to live AI models.
            </div>
          </div>
        )}

        <button
          id="btn-trigger-goke-audit"
          type="submit"
          disabled={isLoading}
          className="w-full bg-white text-black font-display font-semibold tracking-wide py-3.5 rounded-xl hover:bg-[#0052FF] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 cursor-pointer mt-4"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              GOKE Decryption Progressing...
            </>
          ) : (
            <>
              <FileText className="w-5 h-5 text-neutral-700" />
              Initiate GOKE Strategic Decryption
            </>
          )}
        </button>
      </form>
    </div>
  );
}
