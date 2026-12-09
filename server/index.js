const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const { GoogleGenAI } = require("@google/genai");

dotenv.config({ path: path.resolve(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Inisialisasi Gemini API
const ai = new GoogleGenAI();

// Data status harian toko
const storeStatus = {
  isOpen: true,
  stockAvailable: true,
  dailyNote:
    "Alpukat mentega segar ready! Buka sampai jam 18.00 WIB di Pintu Sumber USU.",
  lastUpdated: new Date().toISOString(),
};

// System Prompt sementara (nanti diganti dari folder /docs milik Dustin)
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

// Endpoint 2: POST /api/chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Pesan (message) wajib diisi dan harus berupa teks.",
      });
    }

    let contents = [];
    if (Array.isArray(history) && history.length > 0) {
      contents = history.map((item) => ({
        role: item.role === "user" ? "user" : "model",
        parts: [{ text: item.text }],
      }));
    }

    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: contents,
      config: {
        systemInstruction: POKATBOT_SYSTEM_PROMPT,
        temperature: 0.4,
        maxOutputTokens: 300,
      },
    });

    return res.status(200).json({
      success: true,
      reply: response.text,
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
