import React, { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, ArrowRight, Sparkles } from "lucide-react";
import { ChatMessage, BrandState } from "../types";

interface StrategicConsultDeskProps {
  activeBrand: BrandState;
  hasApiKey: boolean;
}

const CHAT_PROMPTS = [
  "Why is low pricing actually an apology for bad branding?",
  "How can I position myself if I have zero following?",
  "What is Goke's definition of 'high-friction premium'?",
  "Analyze current alignment bottlenecks based on Goke thesis."
];

export default function StrategicConsultDesk({ activeBrand, hasApiKey }: StrategicConsultDeskProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "greet-1",
        role: "assistant",
        content: `Greetings. I am GOKE's AI Master Strategist.
        
We operate on a specific alignment coordinate: **Brand, Person, and Money**. If these three aren't synchronized, your business underperforms—not because the product or code is flawed, but because you are misaligned.

I see we are currently looking at **"${activeBrand.name || "unnamed space"}"** on the dashboard. Ask me any hard questions about your pricing, founder authority limits, content channel bottlenecks, or luxury positioning.`,
        timestamp: new Date().toISOString()
      }
    ]);
  }, [activeBrand.name]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const generateSandboxChatReply = (userMsg: string): string => {
    const msgLower = userMsg.toLowerCase();
    
    if (msgLower.includes("pricing") || msgLower.includes("apology") || msgLower.includes("cheap")) {
      return `### **Pricing, Friction, and Strategic Apology**\n\nIn GOKE theory, low pricing is a silent confession of fear. It means you lack the positioning authority (Brand) or personal trust (Person) to command premium value. Therefore, you apologize with discounts.\n\nWhen you sell a commodity, you are at the mercy of competitor comparison grids. When you sell a **Premium Asset**, you create friction. Friction filters out low-value consumers and creates high transaction room. High pricing buys you the runway to do your finest handcraft. Raise your prices to force your branding to catch up with your worth.`;
    }
    
    if (msgLower.includes("social") || msgLower.includes("following") || msgLower.includes("position myself") || msgLower.includes("person")) {
      return `### **The Zero-Following Creator Path**\n\nYou do not need 500k vanity followers. You need a **highly structured, bulletproof Thought Leadership Pipeline**. Under GOKE theory, the Person axis gets built through daily raw proof-of-work:\n\n1. **Own a Specific Category**: Stop trying to be a generalist 'marketing' or 'tech' agency. Own 'Aesthetic Spatial Logistics' or 'Asynchronous Focus Systems'.\n2. **Share the Behind-the-Scenes**: Document your architectural constraints, code struggles, pricing debates, and operational manifestos.\n3. **Frictioned Ingress**: Make access to you expensive. Filter clients through selective intake procedures. Low following makes you feel *more* elite and boutique if you are heavily gatekept.`;
    }

    if (msgLower.includes("friction") || msgLower.includes("positioning") || msgLower.includes("thesis")) {
      return `### **High-Friction Premium Positioning**\n\nHigh friction means putting obstacles between you and the customer. Commoditized brands make checkout immediate, easy, and transactional. Premium GOKE brands require steps—applications, founder reviews, waiting lists.\n\nFriction acts as an immediate filter for premium attention. It shifts user psychology from *'Am I willing to buy this?'* to *'Am I qualified to experience this?'*. Supreme does this with physical line queues; Rolex does it with multi-year waiting lists. Adopt selective friction to command absolute margins.`;
    }

    if (msgLower.includes("bottleneck") || msgLower.includes("current") || msgLower.includes("audit")) {
      return `### **Real-Time diagnostics of "${activeBrand.name}"**\n\nEvaluating your active matrix:\n- **Brand Current standing**: ${activeBrand.brandScore}/100\n- **Person/Founder Current standing**: ${activeBrand.personScore}/100\n- **Money Current standing**: ${activeBrand.moneyScore}/100\n\n**The Critical Mismatch**: Your Money axis indicates pricing parameters that do not match your current brand prestige goals. If you want high status, you must completely stop standard operational consulting and bundle your time into exclusive strategic retainers. Publish daily content detailing these boundaries to raise your Person score.`;
    }

    return `### **Consultation Log resolved: GOKE Axis**\n\nYour query on **"${userMsg}"** touches the core of our brand-person-money thesis. In businesses that underperform, the founder (Person) is treating themselves as an employee rather than a media distribution asset, and the Brand is positioned as a simple generic utility rather than a high-friction luxury. \n\nWhat are the margins on your main product right now? If you don't have 60%+ gross margins, you can't fund the long-term positioning work required. Let's start there.`;
  };

  const handleSend = async (textToSend?: string) => {
    const promptText = textToSend || inputText;
    if (!promptText.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: promptText,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    if (!hasApiKey) {
      setTimeout(() => {
        const replyText = generateSandboxChatReply(promptText);
        setMessages((prev) => [
          ...prev,
          {
            id: `assist-${Date.now()}`,
            role: "assistant",
            content: replyText,
            timestamp: new Date().toISOString()
          }
        ]);
        setIsLoading(false);
      }, 1500);
      return;
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          currentBrandState: activeBrand
        })
      });

      if (!response.ok) {
        throw new Error("Chat dispatch endpoint failed");
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `assist-${Date.now()}`,
          role: "assistant",
          content: data.text,
          timestamp: new Date().toISOString()
        }
      ]);
    } catch (err) {
      console.warn("Using sandbox conversation fallback:", err);
      const fallbackReply = generateSandboxChatReply(promptText);
      setMessages((prev) => [
        ...prev,
        {
          id: `assist-${Date.now()}`,
          role: "assistant",
          content: fallbackReply,
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-strategic-consultation-panel" className="glass-card rounded-[24px] flex flex-col h-[580px] overflow-hidden border border-white/10 shadow-2xl relative">
      {/* Header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0052FF]/10 border border-[#0052FF]/30 flex items-center justify-center">
            <Bot className="w-4 h-4 text-[#0066FF]" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-display font-extrabold text-white tracking-tight">GOKE AI Consulting Desk</h4>
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block font-medium">Coordinate Optimizer</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#00D8FF]">REAL TIME DESK</span>
        </div>
      </div>

      {/* Messages */}
      <div id="chat-messages-scrollarea" className="flex-1 p-4 overflow-y-auto space-y-4 bg-transparent">
        {messages.map((m) => {
          const isAI = m.role === "assistant";
          return (
            <div
              key={m.id}
              className={`flex gap-3 max-w-[85%] ${
                isAI ? "self-start" : "self-end ml-auto flex-row-reverse"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-mono font-bold border ${
                  isAI
                    ? "bg-[#0D0D0D] border-[#0052FF]/50 text-[#00D8FF]"
                    : "bg-[#161617] border-white/15 text-white"
                }`}
              >
                {isAI ? "G" : "U"}
              </div>

              <div
                id={`chat-msg-${m.id}`}
                className={`rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  isAI
                    ? "bg-[#141416]/90 border border-white/5 text-zinc-300 font-sans space-y-2"
                    : "bg-[#0052FF] text-white"
                }`}
              >
                {m.content.split("\n\n").map((chunk, idx) => {
                  if (chunk.startsWith("###")) {
                    return (
                      <h5 key={idx} className="font-extrabold text-white border-b border-white/5 pb-1 mb-2 text-sm sm:text-base font-display">
                        {chunk.replace(/###\s+/, "")}
                      </h5>
                    );
                  }
                  if (chunk.includes("**")) {
                    return (
                      <p key={idx} className="text-zinc-300 font-sans" dangerouslySetInnerHTML={{
                        __html: chunk.replace(/\*\*(.*?)\*\*/g, '<b class="text-[#00D8FF] font-semibold">$1</b>')
                      }} />
                    );
                  }
                  return <p key={idx} className="font-sans font-light">{chunk}</p>;
                })}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-2.5 max-w-[80%] self-start items-center">
            <div className="w-7 h-7 rounded-lg shrink-0 bg-neutral-900 border border-white/5 flex items-center justify-center">
              <Loader2 className="w-3.5 h-3.5 text-[#00D8FF] animate-spin" />
            </div>
            <span className="text-[11px] text-neutral-500 font-mono tracking-widest uppercase">Deciphering alignments...</span>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested prompts */}
      <div className="px-4 py-2 border-t border-white/5 bg-black/40 flex gap-2 overflow-x-auto shrink-0 no-scrollbar">
        {CHAT_PROMPTS.map((promptText, i) => (
          <button
            key={i}
            id={`chat-prompt-pill-${i}`}
            onClick={() => handleSend(promptText)}
            disabled={isLoading}
            className="text-[10px] whitespace-nowrap bg-[#161617]/40 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white px-3 py-1.5 rounded-full transition duration-150 font-mono flex items-center gap-1 cursor-pointer"
          >
            <span>{promptText}</span>
            <ArrowRight className="w-3 h-3 text-zinc-500" />
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 border-t border-white/5 bg-black/10 shrink-0 flex gap-2">
        <input
          id="chat-input-field"
          type="text"
          placeholder="Query GOKE AI: raise prices, content funnels, alignment issues..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 bg-[#0D0D0D]/80 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#0052FF]/60 transition font-sans"
          disabled={isLoading}
        />
        <button
          id="chat-send-btn"
          onClick={() => handleSend()}
          disabled={isLoading || !inputText.trim()}
          className="px-4 py-2.5 bg-[#0052FF] hover:bg-[#00D8FF] text-white rounded-xl disabled:opacity-45 disabled:cursor-not-allowed transition duration-150 cursor-pointer flex items-center justify-center shadow-lg"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
