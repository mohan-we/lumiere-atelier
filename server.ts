import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Personal Stylist API Endpoint
app.post("/api/gemini/stylist", async (req, res) => {
  try {
    const { prompt, occasion, vibe, gender, preferredColors } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // High-quality fallback response for demo / unconfigured key
      return res.json({
        stylingTitle: "Atelier Haute Silhouette",
        vibeSummary: `An immaculate curation tailored for ${occasion || "a high-profile luxury gathering"} radiating ${vibe || "effortless opulence"}.`,
        outfitConcept: "Structured single-breasted Italian Cashmere blazer in deep Obsidian Noir paired with tapered silk-blend trousers, finished with polished calfskin Chelsea boots and a subtle platinum lapel brooch.",
        colorPalette: ["#121214", "#d4af37", "#2b2d35", "#f4ecd8"],
        recommendedPieces: [
          { name: "Obsidian Cashmere Tailored Coat", category: "Outerwear", reason: "Creates dramatic elongated silhouette with clean architectural shoulders." },
          { name: "Silk Crepe Minimalist Blouse", category: "Tops", reason: "Provides soft, breathable drape and subtle sheen under evening lights." },
          { name: "Pleated Tapered Crepe Trousers", category: "Bottoms", reason: "High-waisted tailoring with comfortable modern movement." },
          { name: "Geometric Gold Signet & Accent Cuff", category: "Accessories", reason: "Understated metallic warmth to tie the ensemble together." }
        ],
        stylingTips: [
          "Keep the collar slightly popped for contemporary architectural framing.",
          "Cuff the sleeves 1 inch to reveal the silk monogram lining.",
          "Pair with a warm amber-bergamot parfum for sensory depth."
        ],
        confidenceScore: 98
      });
    }

    const systemPrompt = `You are the lead Haute Couture Creative Director & Virtual Stylist at LUMIÈRE Atelier in Paris. 
Your tone is classy, sophisticated, articulate, and inspiring. 
Given the user's styling request, occasion, aesthetic vibe, and preferences, respond in STRICT JSON matching this schema:
{
  "stylingTitle": string,
  "vibeSummary": string,
  "outfitConcept": string,
  "colorPalette": string[] (array of 4 hex color codes),
  "recommendedPieces": [
    {
      "name": string,
      "category": string,
      "reason": string
    }
  ],
  "stylingTips": string[] (3 actionable high-fashion styling tips),
  "confidenceScore": number (85 to 99)
}`;

    const userMessage = `Occasion: ${occasion || "Luxury evening event"}
Vibe: ${vibe || "Classy and Modern"}
Gender/Style: ${gender || "Contemporary Unisex/Fluid"}
Preferred Colors: ${preferredColors || "Rich neutrals, Obsidian, Champagne Gold"}
User Prompt: ${prompt || "Curate a show-stopping outfit for me"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Gemini Stylist Error:", error);
    res.status(500).json({ error: "Failed to generate styling curation" });
  }
});

// AI Bespoke Customizer Tailoring Critique API Endpoint
app.post("/api/gemini/customizer-critique", async (req, res) => {
  try {
    const { garmentType, fabric, color, lapel, buttons, lining, silhouette, monogram } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        verdict: "Masterpiece in Proportion & Harmony",
        harmonyScore: 96,
        aestheticCritique: `The juxtaposition of ${fabric} in ${color.name} with ${lapel} lapels creates an arresting architectural presence. The ${buttons} hardware complements the ${lining} interior lining with bespoke Parisian refinement.`,
        suggestedOccasions: ["Private Vernissage / Gala", "Bespoke Red Carpet", "Michelin Star Soiree"],
        curatorNote: monogram?.text ? `Personalized monogram '${monogram.text}' elevates this piece to heirloom status.` : "A timeless collector's garment."
      });
    }

    const systemPrompt = `You are a Master Sartorialist & Bespoke Tailor at a Parisian Haute Couture house. Critique the client's custom bespoke garment configuration and return STRICT JSON:
{
  "verdict": string (catchy high-fashion verdict title),
  "harmonyScore": number (85 to 100),
  "aestheticCritique": string (2-3 sentences praising the fabric, color, hardware, and silhouette balance),
  "suggestedOccasions": string[] (3 elite events suited for this garment),
  "curatorNote": string (a short poetic tailor's observation)
}`;

    const userMessage = `Garment: ${garmentType}
Fabric: ${fabric}
Color: ${JSON.stringify(color)}
Lapel/Collar: ${lapel}
Buttons/Hardware: ${buttons}
Lining: ${lining}
Silhouette: ${silhouette}
Monogram: ${monogram?.text || "None"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json(parsed);
  } catch (error) {
    console.error("Customizer critique error:", error);
    res.status(500).json({ error: "Failed to generate critique" });
  }
});

// Vite middleware and static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LUMIÈRE Atelier Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
