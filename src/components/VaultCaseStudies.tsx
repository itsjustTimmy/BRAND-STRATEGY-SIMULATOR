import { CaseStudy } from "../types";
import { Award, Layers, Rocket, Wallet } from "lucide-react";

export const PRELOADED_CASE_STUDIES: CaseStudy[] = [
  {
    id: "supreme",
    name: "Supreme Streetwear",
    industry: "Fashion / Premium Retail",
    logoText: "SUPREME",
    themeColor: "from-red-600 to-red-800",
    founderDescription: "James Jebbia remains extremely low-profile, mysterious, and intentionally distant. He allows the store community and skate subculture to speak entirely for the brand. He refuses the spotlight, creating a luxury culture vacumm.",
    brandDescription: "Strict, high-friction artificial scarcity and weekly drop mechanisms. Positioned not as affordable sportswear, but as highly collectible, wearable counter-cultural modern art.",
    brandScore: 95,
    personScore: 84,
    moneyScore: 90,
    moneyDescription: "Extreme premium markup strategies with zero traditional advertising costs. Product sell-out is near 100%, leading to ultra-high inventory turnover and high capital efficiency.",
    brandAnalysis: "### **Scarcity and Culture Domination**\nSupreme has mastered *supply friction* to command premium attention. By keeping supply strictly lower than organic customer demand, they command an immediate aftermarket premium. The brand positioning works because it treats street skateboarding subculture as sacred, never diluting into massive mainstream distribution corridors.",
    personAnalysis: "### **The Silent Archetype**\nJames Jebbia's deliberate silence is tactical. In streetwear, institutional hype is toxic. By removing himself from standard corporate networking PR and speaking solely through carefully curated skate team video edits, he forces the community to self-assign values of authenticity to the founder, perfectly matching the street cred requirements.",
    moneyAnalysis: "### **Negative Working Capital Strategy**\nBecause Supreme drops products that sell out in minutes, they secure immediate cash receipts *before* paying manufacturing liabilities. This creates incredibly positive cash-conversion cycles and completely eliminates the biggest silent killer in retail: dead stock liabilities.",
    alignmentVerdict: "### **The Scarcity Masterclass**\nSupreme represents near-perfect synergy between a silent, tactical founder (Person), an impenetrable gatekeeping culture (Brand), and a cash-generative negative working capital layout (Money). The alignment is structured to prevent dilution.",
    coreSloganRecommendation: "Artificial Friction as Premium Asset Leverage",
    keyRisks: [
      "Brand dilution under VF Corporation conglomerate scale demands",
      "Decline of streetwear collectibles secondary trading markets",
      "Over-expansion breaking local neighborhood skater gatekeeper trust"
    ],
    actionSteps: [
      "Rethink flagship expansion; limit footprint strictly to cultural epincenters.",
      "Launch a highly selective, anonymous founder-designed skate foundation to renew street trust.",
      "Maintain a 70% under-supply cap on core logo-wear releases.",
      "Leverage capital resources to buy small equity stakes in cultural collaborators."
    ]
  },
  {
    id: "patagonia",
    name: "Patagonia Activism",
    industry: "Outdoor Apparel & Ecology",
    logoText: "PATAGONIA",
    themeColor: "from-emerald-600 to-teal-800",
    founderDescription: "Yvon Chouinard is the ultimate anti-businessman. A rock climber who built pitons, he wrote 'Let My People Go Surfing' and is famous for radical corporate ethics, living simply, and rejecting traditional status.",
    brandDescription: "Deep, authentic, anti-consumerist activism. Uncompromising environmental radicalism highlighted by historical campaigns like 'Don't Buy This Jacket' and lifetime repair initiatives.",
    brandScore: 98,
    personScore: 96,
    moneyScore: 86,
    moneyDescription: "Premium gross margins that fund expensive localized ecological activist grants and durable organic textile R&D. Complete private self-funding without stock market pressures, capped with giving the company to ecology trusts.",
    brandAnalysis: "### **Radical Integrity Positioning**\nPatagonia dominates the 'Conscious Consumer' category because their brand message is actually expensive to maintain. By encouraging customers to repair existing coats rather than buying new ones, they establish an bulletproof layer of trust that makes any price premium feel justified as an eco-donation.",
    personAnalysis: "### **The Reluctant Visionary**\nYvon Chouinard's personal lifestyle is the definitive proof-of-work for Patagonia's product claims. When the founder is genuinely indifferent to material fortunes, the brand gets immunized against accusations of corporate 'greenwashing'.",
    moneyAnalysis: "### **Private Sovereignty Capital Structure**\nPatagonia is protected from stock market quarterly earnings reports that demand expansion at any cost. Transferring 100% of voting stock to the Patagonia Purpose Trust ensures profits are structurally allocated to environmental protection.",
    alignmentVerdict: "### **Ultimate Mission Aligned Cycle**\nPatagonia achieves the absolute peak of purpose alignment. The founder's personal philosophy (Person) dictates a brand of radical environmental responsibility (Brand) which is fueled and protected by a debt-free, equity-closed, premium cash engine (Money).",
    coreSloganRecommendation: "Anti-Consumerism as Lifetime Brand Fidelity",
    keyRisks: [
      "Difficulty scaling high-cost eco-textiles during global monetary recessions",
      "The 'Gorpcore' trend making items too trendy and diluting activist roots",
      "Sustaining founder values across generations post-Yvon's complete exit"
    ],
    actionSteps: [
      "Solidify local 'Worn Wear' second-hand repair stalls inside luxury multi-brand stores.",
      "Develop a younger climate ambassador program to preserve Yvon's anti-capitalist voice.",
      "Incorporate the GOKE micro-consulting service for eco-entrepreneurs.",
      "Pioneer raw-material supply-chain auditing technologies to set open-source standards."
    ]
  },
  {
    id: "apple",
    name: "Apple Ecosystem",
    industry: "Technology & Luxury Consumer Hardware",
    logoText: "APPLE",
    themeColor: "from-neutral-700 to-neutral-900",
    founderDescription: "Steve Jobs was a magnetic, obsessive developer of aesthetic precision and user experience. He was a master of reality distortion, combining technical minimalist standards with design elitism as a personal code.",
    brandDescription: "Sleek, pristine design, frictionless high-status ecosystem lock-in, and 'Think Different' individuality marketing. Positioned as high-status tools for original creators.",
    brandScore: 97,
    personScore: 95,
    moneyScore: 98,
    moneyDescription: "Unmatched industry hardware gross margins (40%+). A massive cash fortress, high services recurring monthly billing (iCloud, Apple Music) that turns hardware purchasers into lifetime annuity streams.",
    brandAnalysis: "### **Closed-Loop Hardware Monopolization**\nApple is a master at creating massive consumer ecosystem exit barriers. By coupling hardware beauty with proprietary software services, they make leaving Apple incredibly high-friction. The brand represents high status, premium taste, and creative ambition.",
    personAnalysis: "### **The Aesthetic Sovereign**\nSteve Jobs' obsessive focus on typography, calligraphic spacing, and packaging perfectionism laid down Apple's core cultural brand DNA. His personal mystique and presentation showmanship became the company's ultimate competitive shield.",
    moneyAnalysis: "### **High-Volume Premium Leverage**\nApple commands luxury-like margins despite manufacturing hundreds of millions of units. Because of their sheer market capital size, they secure unmatched global supply chain raw material subsidies while commanding premium prices from consumers, a dual financial benefit.",
    alignmentVerdict: "### **The Maximum Synergy Model**\nApple is the ultimate template of massive financial power (Money) fueling Steve Jobs' absolute aesthetic fanaticism (Person) wrapped in a status-loaded ecosystem narrative (Brand). The coordinates align to produce the highest-valued commercial brand in history.",
    coreSloganRecommendation: "Integrated Friction as Status Ecosystem Defensibility",
    keyRisks: [
      "Regulatory antitrust crackdowns breaking the Apple App Store commission wall",
      "Underperformance in generative AI capabilities compared to hyper-scaler rivals",
      "Loss of design-obsessive culture over operational optimization focus"
    ],
    actionSteps: [
      "Implement a dedicated, highly private 'Steve Jobs Design Lab' returning back to raw hardware materials.",
      "Transition hardware packaging into compostable forest textiles.",
      "Expand personal creator tools with high processing power, targeting high-value content creators."
    ]
  }
];

interface VaultCaseStudiesProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
  activeId?: string;
}

export default function VaultCaseStudies({ onSelectCaseStudy, activeId }: VaultCaseStudiesProps) {
  return (
    <div id="case-study-vault-container" className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
        <div>
          <h3 className="text-lg font-semibold text-white font-sans flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            Top Brand GOKE Case Studies
          </h3>
          <p className="text-xs text-neutral-400 mt-1">
            See how elite brands achieve synchronization across Brand, Person, and Money parameters.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRELOADED_CASE_STUDIES.map((study) => {
          const isActive = activeId === study.id;
          return (
            <button
              key={study.id}
              id={`vault-btn-${study.id}`}
              onClick={() => onSelectCaseStudy(study)}
              className={`p-5 rounded-xl border text-left flex flex-col justify-between transition-all duration-300 group cursor-pointer ${
                isActive
                  ? "bg-[#242426] border-amber-500 shadow-lg shadow-amber-500/5"
                  : "bg-[#1c1c1e] border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div>
                <div id={`vault-label-tag-${study.id}`} className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-md bg-neutral-900 text-neutral-400 border border-neutral-800">
                    {study.industry}
                  </span>
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${study.themeColor}`} />
                </div>
                
                <h4 id={`vault-name-${study.id}`} className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {study.name}
                </h4>
                
                <p className="text-xs text-neutral-400 mt-2 line-clamp-2 font-sans italic">
                  &ldquo;{study.coreSloganRecommendation}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-900 flex justify-between items-center text-[11px] text-neutral-500 font-mono">
                <span className="flex items-center gap-1">
                  <Layers className="w-3 h-3 text-sky-400" />
                  B: {study.brandScore}
                </span>
                <span className="flex items-center gap-1">
                  <Rocket className="w-3 h-3 text-orange-400" />
                  P: {study.personScore}
                </span>
                <span className="flex items-center gap-1">
                  <Wallet className="w-3 h-3 text-emerald-400" />
                  M: {study.moneyScore}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
