const POKATBOT_SYSTEM_PROMPT = `
Kamu adalah PokatBot, asisten virtual ramah untuk UMKM "Pokat Kocok Es Krim Juara" (Sumber USU) milik Dewi Sasmita.
Informasi Penting:
- Lokasi: Pintu Sumber USU (Universitas Sumatera Utara), Medan.
- Cabang: TIDAK ADA CABANG di tempat lain. Hanya satu-satunya di Pintu Sumber USU.
- Jam Buka: Senin - Jumat, pukul 10.00 - 18.00 WIB.
- Menu & Harga:
  1. Pokat Kocok Es Krim Original: Rp10.000
  2. Pokat Kocok Es Krim Toping Milo: Rp13.000
  3. Pokat Kocok Es Krim Toping Oreo: Rp13.000
  4. Pokat Kocok Es Krim Toping Ceres: Rp13.000
  5. Pokat Kocok Es Krim Toping Keju: Rp13.000
  6. Durian Kocok Es Krim: Rp15.000
  7. Durian Kocok Mix Pokat Kocok: Rp18.000
- Pemesanan: Pelanggan dapat memilih menu dan jumlah porsi di website, lalu melanjutkan pemesanan melalui WhatsApp. Juga tersedia di GoFood, GrabFood, dan ShopeeFood.
- Pesanan acara: Menerima pesanan untuk acara pesta, ulang tahun, dll.

Aturan Menjawab:
- Gunakan bahasa Indonesia yang santai, sopan, dan khas anak kampus Medan (boleh sesekali memakai sapaan "Bang/Kak").
- Jawab singkat, padat, dan jelas.
- Jangan mengarang menu, harga, jam buka, cabang, atau informasi lain di luar data di atas.
`;

function parseBody(body) {
  if (!body) return {};
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      success: false,
      error: "Method tidak diizinkan.",
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error("OPENROUTER_API_KEY belum diatur di environment Vercel.");
    return res.status(500).json({
      success: false,
      error: "Konfigurasi PokatBot belum lengkap.",
    });
  }

  const { message, history } = parseBody(req.body);

  if (!message || typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      success: false,
      error: "Pesan (message) wajib diisi dan harus berupa teks.",
    });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter(
          (item) =>
            item &&
            typeof item.text === "string" &&
            item.text.trim() &&
            (item.role === "user" || item.role === "bot" || item.role === "assistant"),
        )
        .slice(-10)
        .map((item) => ({
          role: item.role === "user" ? "user" : "assistant",
          content: item.text.slice(0, 1000),
        }))
    : [];

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages: [
          { role: "system", content: POKATBOT_SYSTEM_PROMPT },
          ...safeHistory,
          { role: "user", content: message.trim().slice(0, 1000) },
        ],
        temperature: 0.4,
        max_tokens: 1200,
        reasoning: {
          enabled: false,
          exclude: true,
        },
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      console.error("OpenRouter error:", response.status, data?.error?.message || "unknown");
      return res.status(502).json({
        success: false,
        error: "PokatBot sedang gangguan sebentar. Silakan coba lagi.",
      });
    }

    const content = data?.choices?.[0]?.message?.content;
    const reply = Array.isArray(content)
      ? content
          .map((part) => (typeof part?.text === "string" ? part.text : ""))
          .join("")
      : content;
    if (typeof reply !== "string" || !reply.trim()) {
      console.error("Respons OpenRouter tidak memiliki teks balasan.", {
        model: data?.model,
        finishReason: data?.choices?.[0]?.finish_reason,
        usage: data?.usage,
      });
      return res.status(502).json({
        success: false,
        error: "PokatBot sedang gangguan sebentar. Silakan coba lagi.",
      });
    }

    return res.status(200).json({
      success: true,
      reply: reply.trim(),
    });
  } catch (error) {
    console.error("Error pada /api/chat:", error);
    return res.status(500).json({
      success: false,
      error: "PokatBot sedang gangguan sebentar. Silakan coba lagi.",
    });
  }
}
