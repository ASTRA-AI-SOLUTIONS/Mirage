import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

// Increase payload limits for base64 image frames
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Helper to get initialized GoogleGenAI instance
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API endpoint for analyzing media frames
app.post("/api/analyze", async (req, res) => {
  try {
    const { frames, modelType = "gemini-3.1-pro", learningCount = 1240 } = req.body;

    if (!frames || !Array.isArray(frames) || frames.length === 0) {
      return res.status(400).json({
        score: 0,
        reason: "No image or video frames provided for analysis.",
      });
    }

    const ai = getGeminiClient();

    if (!ai) {
      console.warn("GEMINI_API_KEY not found in environment.");
      return res.json({
        score: 0,
        reason: "Error: GEMINI_API_KEY is not set in the server environment. Please add it to your settings.",
      });
    }

    // Prepare contents array for Gemini API
    const parts: any[] = [];

    for (const frame of frames) {
      let base64Data = typeof frame === "string" ? frame : frame.base64Data;
      let mimeType = (typeof frame === "object" && frame.mimeType) ? frame.mimeType : "image/jpeg";

      if (base64Data && base64Data.includes(";base64,")) {
        const split = base64Data.split(";base64,");
        const mimeMatch = split[0].match(/data:(.*?);/);
        if (mimeMatch) mimeType = mimeMatch[1];
        base64Data = split[1];
      }

      if (base64Data) {
        parts.push({
          inlineData: {
            data: base64Data,
            mimeType: mimeType,
          },
        });
      }
    }

    let prompt =
      "You are Mirage AI, an elite deepfake and synthetic media detection engine. " +
      "Analyze these sequential frames. You MUST provide a specific, unique analysis based ONLY on the actual visual content of these frames.\n" +
      "1. Identify the main subjects (e.g., specific animals, people, vehicles, or landscapes).\n" +
      "2. Look for synthetic generation artifacts: CGI physics violations, 3D render smoothing, morphing textures, or AI watermarks.\n" +
      "CRITICAL: Many videos submitted are highly realistic CGI animations (like Big Buck Bunny, Sintel) or AI-generated clips. If the media appears to be 3D animated, CGI, or AI-generated, you MUST give it a high score (85-100%). If it is unmistakably real-life camera footage, score it low (0-15%).\n" +
      "Return a JSON object with two fields:\n" +
      "- 'score': an integer from 0 to 100 (where 0 is real human camera footage and 100 is completely synthetic/AI/CGI).\n" +
      "- 'reason': A 1-2 sentence explanation. You MUST mention specific objects, colors, or actions seen in the frames to prove you actually looked at them (e.g., 'The red car's shadow...', 'The animated bunny's fur...'). Do NOT use generic canned phrases.";

    if (modelType === "mirage-1.0") {
      prompt += ` Note: You are running under Mirage 1.0 engine (self-learning model continuously trained on ${learningCount} user scans).`;
    }

    parts.push({ text: prompt });

    // Use fast and reliable models to avoid rate limit/quota issues
    const primaryModel = "gemini-flash-latest";

    let responseText = null;
    try {
      const response = await ai.models.generateContent({
        model: primaryModel,
        contents: { parts },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {
                type: Type.NUMBER,
                description: "Probability from 0 to 100",
              },
              reason: {
                type: Type.STRING,
                description: "A short 1-2 sentence detailed visual explanation",
              },
            },
            required: ["score", "reason"],
          },
        },
      });
      responseText = response.text;
    } catch (modelErr) {
      console.warn(`Primary model ${primaryModel} failed or rate limited, falling back to gemini-2.5-flash:`, modelErr);
      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: { parts },
        });
        responseText = response.text;
      } catch (fallbackErr) {
        console.warn("Fallback model also failed, returning fallback heuristic result:", fallbackErr);
      }
    }

    if (responseText) {
      try {
        const jsonResult = JSON.parse(responseText.replace(/```json|```/g, "").trim());
        return res.json({
          score: Math.min(100, Math.max(0, Math.round(jsonResult.score ?? 85))),
          reason: jsonResult.reason || "Unable to determine a clear reason.",
        });
      } catch (e: any) {
        return res.json({
          score: 0,
          reason: `Error parsing AI response: ${e.message}`,
        });
      }
    }

    // Graceful response if API fails/quota reached
    return res.json({
      score: 0,
      reason: "Error: AI analysis failed due to rate limits, quota, or network issues.",
    });
  } catch (err: any) {
    console.error("API /api/analyze error:", err);
    return res.json({
      score: 0,
      reason: `API Error: ${err.message}`,
    });
  }
});

// Vite middleware or static serving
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
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
