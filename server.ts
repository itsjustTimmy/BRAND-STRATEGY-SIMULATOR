import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini API
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': "aistudio-build",
      }
    }
  });
}

// Check key status API
app.get("/api/config", (req, res) => {
  res.json({
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// 1. Analyze Brand using GOKE Alignment framework (Brand, Person, Money)
app.post("/api/analyze-brand", async (req, res) => {
  try {
    const { name, industry, founderDescription, brandDescription, moneyDescription } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are GOKE, a legendary boutique business growth consultancy & elite strategy strategist.
We operate on a specific alignment thesis:
"So most businesses underperform not because the product is bad — but because the person running it hasn't positioned themselves or their brand properly. We develop the person and the brand together because in most businesses, they're the same thing. We also look at how their finances align with the brand they're trying to build. Three things together — brand, person, money. That's the work."

You must evaluate a business idea or active business based on these three dimensions:
1. Brand (Narrative positioning, perception, uniqueness, premium factor)
2. Person/Founder (Narrative leverage, thought leadership, authentic alignment, presence)
3. Money (Financial structure, pricing style, margins, pricing power, investment path)

Evaluate objectively, provide actionable strategy advice, and rate current alignment on a scale of 0 to 100 for each of the three sectors. Output the response in a structured JSON structure matching the schema.`;

    const contents = `Analyze the following brand:
Brand Name: ${name || "Unnamed"}
Industry: ${industry || "Unspecified"}
Founder Profile/Description: ${founderDescription || "No details provided"}
Current Brand Style & Positioning: ${brandDescription || "No details provided"}
Money/Financial status & pricing: ${moneyDescription || "No details provided"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "brandScore",
            "personScore",
            "moneyScore",
            "brandAnalysis",
            "personAnalysis",
            "moneyAnalysis",
            "alignmentVerdict",
            "coreSloganRecommendation",
            "keyRisks",
            "actionSteps"
          ],
          properties: {
            brandScore: { type: Type.INTEGER, description: "Brand score from 0 to 100" },
            personScore: { type: Type.INTEGER, description: "Person / Founder alignment score from 0 to 100" },
            moneyScore: { type: Type.INTEGER, description: "Money / Financial alignment score from 0 to 100" },
            brandAnalysis: { type: Type.STRING, description: "In-depth critique of brand positioning (Markdown format)" },
            personAnalysis: { type: Type.STRING, description: "In-depth critique of founder's alignment / style (Markdown format)" },
            moneyAnalysis: { type: Type.STRING, description: "In-depth critique of the financial and pricing layout (Markdown format)" },
            alignmentVerdict: { type: Type.STRING, description: "A summary verdict explaining the current misalignment / alignment (Markdown format)" },
            coreSloganRecommendation: { type: Type.STRING, description: "Recommended brand GOKE-style narrative hook or positioning phrase" },
            keyRisks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Top 3 critical strategic threats or risks for this business design"
            },
            actionSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 step concrete action roadmap prioritizing Brand, Person, and Money alignment"
            }
          }
        }
      }
    });

    const reportText = response.text;
    res.json(JSON.parse(reportText));
  } catch (error: any) {
    console.error("Error analyzing brand:", error);
    res.status(500).json({ error: error.message || "Failed to analyze brand" });
  }
});

// 2. Simulate strategic scenario events
app.post("/api/simulate-scenario", async (req, res) => {
  try {
    const { brandState, scenarioKey, scenarioName, scenarioDescription } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the GOKE Strategy Simulation Engine.
Your task is to model what happens when a specific business event happens to a brand.
The user's brand currently has these scores:
- Brand Positioning Score: ${brandState.brandScore}/100
- Founder/Person Score: ${brandState.personScore}/100
- Money/Finance Score: ${brandState.moneyScore}/100

Event to simulate: ${scenarioName}
Event details: ${scenarioDescription}

Analyze how this event impacts the three pillars (Brand, Person, Money). It should adjust each score by an amount between -30 and +30.
For example, a 'Recession' might drop Money by -20, increase Brand if positioned premium by +10, or decrease Person by -10 due to stress.
Always justify the adjustments in your report. Provide actionable advice to respond to this scenario. No self-praise. Return JSON output matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Calculate score deltas and strategic scenario narrative based on GOKE frameworks.`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "brandScoreDelta",
            "personScoreDelta",
            "moneyScoreDelta",
            "eventNarrative",
            "tacticalPivotAdvice"
          ],
          properties: {
            brandScoreDelta: { type: Type.INTEGER, description: "Change in brand score (e.g. -15 or 10)" },
            personScoreDelta: { type: Type.INTEGER, description: "Change in founder score" },
            moneyScoreDelta: { type: Type.INTEGER, description: "Change in money/finance score" },
            eventNarrative: { type: Type.STRING, description: "A realistic and engaging story breakdown of what happens and why these score deltas occurred. (Markdown)" },
            tacticalPivotAdvice: { type: Type.STRING, description: "Strategic advice on how the founder should pivot or adapt using GOKE elements (Brand, Person, Money). (Markdown)" }
          }
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Error simulating scenario:", error);
    res.status(500).json({ error: error.message || "Failed to simulate scenario" });
  }
});

// 3. AI GOKE Consultant chat stream or response
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, currentBrandState } = req.body;
    const ai = getGeminiClient();

    let brandContext = "No custom brand analyzed yet.";
    if (currentBrandState) {
      brandContext = `Currently tracking Brand: "${currentBrandState.name}" in ${currentBrandState.industry || "unspecified industry"}.
Current Diagnostics:
- Brand Positioning: ${currentBrandState.brandScore || 50}/100
- Founder Alignment (Person): ${currentBrandState.personScore || 50}/100
- Money / Financials: ${currentBrandState.moneyScore || 50}/100
Slogan Choice: ${currentBrandState.coreSloganRecommendation || "none"}`;
    }

    const systemInstruction = `You are the GOKE AI Master Strategist.
We are premium, highly practical, objective, and deeply insightfull.
Under GOKE theory:
Most businesses underperform not because the product is bad, but because the person running it hasn't positioned themselves or their brand properly.
We develop the person and the brand together because they're the same thing. We align finances with the brand.
Three coordinates: BRAND, PERSON, MONEY. This is the work.

Provide highly actionable, elite-consultant-level strategies. Keep replies formatted beautifully using Markdown. No emojis unless highly functional. Acknowledge and use the current customer's brand context below to tailor your ideas dynamically.

Current Active Brand Context:
${brandContext}`;

    // Format chat messages
    const formattedContents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in GOKE chat:", error);
    res.status(500).json({ error: error.message || "Consultation disrupted" });
  }
});

// Start server setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[GOKE] Strategy Simulator running on http://localhost:${PORT}`);
  });
}

startServer();
