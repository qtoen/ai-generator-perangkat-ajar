import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API Route
  app.post("/api/generate", async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured in environment variables." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || "Anda adalah asisten ahli administrasi kurikulum merdeka.",
          temperature: 0.7,
        }
      });

      return res.json({ text: response.text });
    } catch (error: any) {
      console.error("Error generating content:", error);
      return res.status(500).json({ error: error.message || "An error occurred during text generation." });
    }
  });

  // Blogger API - List Blogs Proxy Route
  app.get("/api/blogger/blogs", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: "Missing authorization token." });
      }

      const response = await fetch("https://www.googleapis.com/blogger/v3/users/self/blogs", {
        headers: {
          Authorization: authHeader,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Blogger API Error (List Blogs):", errorText);
        return res.status(response.status).json({ error: `Blogger API error: ${errorText}` });
      }

      const data = await response.json();
      return res.json(data);
    } catch (error: any) {
      console.error("Failed to list blogs:", error);
      return res.status(500).json({ error: error.message || "Failed to list Blogger blogs." });
    }
  });

  // Blogger API - Create Post Proxy Route
  app.post("/api/blogger/post", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: "Missing authorization token." });
      }

      const { blogId, title, content, isDraft } = req.body;
      if (!blogId || !title || !content) {
        return res.status(400).json({ error: "blogId, title, and content are required." });
      }

      const url = `https://www.googleapis.com/blogger/v3/blogs/${blogId}/posts?isDraft=${!!isDraft}`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          kind: "blogger#post",
          title: title,
          content: content,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Blogger API Error (Create Post):", errorText);
        return res.status(response.status).json({ error: `Blogger API error: ${errorText}` });
      }

      const data = await response.json();
      return res.json(data);
    } catch (error: any) {
      console.error("Failed to create Blogger post:", error);
      return res.status(500).json({ error: error.message || "Failed to post to Blogger." });
    }
  });

  // Vite Middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
