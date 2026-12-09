const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data status harian toko
const storeStatus = {
  isOpen: true,
  stockAvailable: true,
  dailyNote: "Alpukat mentega segar ready! Buka sampai jam 18.00 WIB di Pintu Sumber USU.",
  lastUpdated: new Date().toISOString(),
};

// System Prompt sementara
const POKATBOT_SYSTEM_PROMPT = `
Kamu adalah PokatBot, asisten virtual ramah untuk UMKM "Es Krim Pokat Kocok Sumber" milik Dewi Sasmita.
Informasi Penting:
- Lokasi: Pintu Sumber USU (Universitas Sumatera Utara), Medan.
- Cabang: TIDAK ADA CABANG di tempat lain. Hanya satu-satunya di Pintu Sumber USU.
- Jam Buka: Setiap hari, pukul 10.00 - 18.00 WIB (atau tutup lebih awal jika stok alpukat habis).
- Menu & Harga:
  1. Pokat Kocok Original: Rp 10.000
  2. Pokat Kocok Es Krim (Cokelat/Vanila/Stroberi): Rp 13.000
  3. Pokat Kocok Spesial Full Topping (Es Krim + Keju + Milo/Meses): Rp 15.000
- Pemesanan / Pre-Order: Pelanggan bisa memesan langsung lewat tombol WhatsApp di website ini dengan memilih jumlah porsi terlebih dahulu.

Aturan Menjawab:
- Gunakan bahasa Indonesia yang santai, sopan, dan khas anak kampus Medan (boleh sesekali pakai sapaan "Bang/Kak").
- Jawab singkat, padat, dan jelas. Jangan mengarang menu atau harga di luar data di atas.
`;

// Endpoint 1: GET /api/status
app.get("/api/status", (req, res) => {
  res.status(200).json({
    success: true,
    data: storeStatus,
  });
});

// Endpoint 2: POST /api/chat (via OpenRouter)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Pesan (message) wajib diisi dan harus berupa teks.",
      });
    }

    const apiKey = process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        error: "API Key belum dikonfigurasi di server/.env.",
      });
    }

    const messages = [{ role: "system", content: POKATBOT_SYSTEM_PROMPT }];

    if (Array.isArray(history) && history.length > 0) {
      for (const item of history) {
        if (item && typeof item.text === "string") {
          messages.push({
            role: item.role === "user" ? "user" : "assistant",
            content: item.text,
          });
        }
      }
    }

    messages.push({ role: "user", content: message });

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "PokatBot Sumber USU",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages,
        temperature: 0.4,
        max_tokens: 300,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter Error:", data);
      throw new Error(data?.error?.message || `HTTP Error ${response.status}`);
    }

    const replyText = data?.choices?.[0]?.message?.content;
    if (!replyText) {
      throw new Error("Respons dari OpenRouter kosong.");
    }

    return res.status(200).json({
      success: true,
      reply: replyText,
    });
  } catch (error) {
    console.error("Error pada /api/chat:", error);
    return res.status(500).json({
      success: false,
      error: "Maaf, PokatBot sedang gangguan sebentar. Silakan coba lagi.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
