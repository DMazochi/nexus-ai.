const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "https://dmazochi.github.io"
}));
app.use((req, res, next) => {
  if (req.method === "POST" && req.path === "/chat") {
    const origin = req.headers.origin;

    if (origin !== "https://dmazochi.github.io") {
      return res.status(403).json({
        error: "Acesso não autorizado."
      });
    }
  }

  next();
}); 

app.use(express.json({ limit: "10kb" }));
app.post("/login", (req, res) => {
  const { password } = req.body;

  if (!process.env.NEXUS_ACCESS_PASSWORD) {
    return res.status(503).json({ error: "Login não configurado." });
  }

  if (password !== process.env.NEXUS_ACCESS_PASSWORD) {
    return res.status(401).json({ error: "Senha incorreta." });
  }

  res.json({ success: true });
});

app.get("/", (req, res) => {
  res.send("NEXUS AI Server está funcionando!");
});

const limiteChat = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  message: {
    error: "Muitas mensagens. Tente novamente em um minuto."
  }
});

app.post("/chat", limiteChat, async (req, res) => {
  if (
    !process.env.NEXUS_ACCESS_PASSWORD ||
    req.get("x-nexus-password") !== process.env.NEXUS_ACCESS_PASSWORD
  ) {
    return res.status(401).json({
      error: "Senha de acesso incorreta."
    });
  }
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim() || message.length > 1000) {
      return res.status(400).json({
        error: "A mensagem deve ter entre 1 e 1000 caracteres."
      });
    }

    if (!process.env.GEMINI_API_KEY || !process.env.GEMINI_MODEL) {
      return res.status(503).json({
        error: "A IA ainda não foi configurada."
      });
    }

    const { GoogleGenAI } = await import("@google/genai");

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: message
    });

    res.json({ reply: response.text });

  } catch (error) {
    console.error("Erro na IA:", error.message);
    res.status(500).json({
      error: "Não foi possível obter uma resposta."
    });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("NEXUS AI iniciado na porta 3000");
});