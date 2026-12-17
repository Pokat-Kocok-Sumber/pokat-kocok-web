export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      success: false,
      error: "Method tidak diizinkan.",
    });
  }

  return res.status(200).json({
    success: true,
    data: {
      isOpen: true,
      stockAvailable: true,
      dailyNote: "Buka Senin - Jumat pukul 10.00 - 18.00 WIB di Pintu Sumber USU.",
      lastUpdated: new Date().toISOString(),
    },
  });
}
