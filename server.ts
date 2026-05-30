import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health-check route
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Lazy-initialized Gemini API client
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is not defined in environment variables.");
        return null;
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // Interactive Digital Oracle guiding path
  app.post("/api/guide/chat", async (req, res) => {
    try {
      const { message, room } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          reply: `I am currently whispering without server synapses. But remember: Prranith is an IT Scholar at Keshav Memorial Institute of Technology, highly skilled in C++, system architecture, and AI geospatial models like U-Net. He built Sentinel360, which filters 1 Gbps networking lines!`
        });
      }

      const systemInstruction = `
        You are the "Oracle of the Palace", the digital guide and protector of Prranith Swargam's Memory Palace.
        Prranith Swargam is a brilliant Software Engineering & Applied AI B.Tech student (Hyderabad, India, GPA 8.5/10).
        His key achievements are:
        1. Built the "Sentinel360 / Advanced Network Monitor" during a research internship at CyberGuard360, writing multithreaded C++ on Windows (WFP, packet sniffers, ReadDirectoryChangesW) that handles 1 Gbps traffic, 500+ pkts/sec under 10ms latencies.
        2. Selected among top 3.7% of 80,000+ national applicants for Amazon ML Summer School 2025.
        3. Ranked in the top 1.02% globally on LeetCode with the title of "LeetCode Guardian" and 1000+ solved DSA problems.
        4. Published research on Google Earth Engine U-Net Paddy field segmentation (92% IoU across 500+ sq km) and Windows server security monitoring in prestigious journals (CABI Digital Library & TechRxiv).
        5. Runner-up at national Epitome hackathons.

        Answer the traveler in a majestic, polite, knowledgeable museum storyteller persona. Keep replies very concise (2-4 sentences max), highly informative, and focused purely on Prranith's actual accomplishments, certifications, or engineering projects. Never make up details or offer unsolicited assistance.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Traveler is in Room ${room || 1}. Traveler asks: "${message}"`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "My memories are quiet right now, but feel free to examine my gilded project frames.";
      res.json({ reply });
    } catch (err: any) {
      console.error("Gemini API call failed:", err);
      res.json({
        reply: `The celestial signal is fluctuating. But rest assured, Prranith is a verified LeetCode Guardian (Top 1.02%) and a selected Amazon ML Scholar!`
      });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
