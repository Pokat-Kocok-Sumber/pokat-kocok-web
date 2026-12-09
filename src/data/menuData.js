// SINGLE SOURCE OF TRUTH. Jangan tulis ulang nama, harga, atau nomor di komponen.

export const umkmInfo = {
  name: "Pokat Kocok Es Krim Juara",
  subtitle: "Sumber USU",
  owner: {
    name: "Dewi Sasmita",
    age: null,
    label: "Dewi Sasmita (x Tahun)",
  },
  businessAge: "±2 tahun",
  location: "Pintu Sumber USU, Medan",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pintu+Sumber+USU+Medan",
  branchNote: "Tidak Ada Cabang",
  openingHours: "Senin - Jumat | 10.00 - 18.00 WIB",
  whatsapp: {
    primary: { number: "6281361045145", display: "0813-6104-5145" },
    secondary: { number: "6281262484934", display: "0812-6248-4934" },
  },
  specialOrder: "Menerima Pesanan untuk Acara Pesta, Ulang Tahun, Dll",
  deliveryPlatforms: ["GoFood", "GrabFood", "ShopeeFood"],
};

export const menuList = [
  {
    id: "pokat-original",
    name: "Pokat Kocok Es Krim Original",
    price: 10000,
    priceLabel: "10K",
    description: "Alpukat kocok dengan es krim, rasa klasik yang creamy.",
    isPopular: true,
  },
  {
    id: "pokat-milo",
    name: "Pokat Kocok Es Krim Toping Milo",
    price: 13000,
    priceLabel: "13K",
    description: "Pokat kocok es krim dengan taburan Milo cokelat malt.",
    isPopular: true,
  },
  {
    id: "pokat-oreo",
    name: "Pokat Kocok Es Krim Toping Oreo",
    price: 13000,
    priceLabel: "13K",
    description: "Pokat kocok es krim dengan remahan Oreo yang renyah.",
    isPopular: false,
  },
  {
    id: "pokat-ceres",
    name: "Pokat Kocok Es Krim Toping Ceres",
    price: 13000,
    priceLabel: "13K",
    description: "Pokat kocok es krim dengan meses cokelat Ceres.",
    isPopular: false,
  },
  {
    id: "pokat-keju",
    name: "Pokat Kocok Es Krim Toping Keju",
    price: 13000,
    priceLabel: "13K",
    description: "Pokat kocok es krim dengan parutan keju gurih.",
    isPopular: false,
  },
  {
    id: "durian-kocok",
    name: "Durian Kocok Es Krim",
    price: 15000,
    priceLabel: "15K",
    description: "Durian kocok dengan es krim untuk pencinta durian.",
    isPopular: false,
  },
  {
    id: "durian-mix-pokat",
    name: "Durian Kocok Mix Pokat Kocok",
    price: 18000,
    priceLabel: "18K",
    description: "Perpaduan durian kocok dan pokat kocok dalam satu porsi.",
    isPopular: true,
  },
];

export const avocadoBenefits = {
  items: [
    { id: "otak", title: "Menjaga Kesehatan dan Fungsi Otak" },
    { id: "kolesterol", title: "Menurunkan Kolesterol" },
    { id: "mata", title: "Untuk Kesehatan Mata" },
    { id: "berat-badan", title: "Membantu Menurunkan Berat Badan" },
    { id: "jantung", title: "Baik Bagi Kesehatan Jantung" },
  ],
  nutritionNote:
    "Alpukat juga kaya Potasium dan Vitamin K untuk kesehatan tulang serta daya tahan tubuh mahasiswa.",
};

export const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#edukasi", label: "Edukasi" },
  { href: "#profil", label: "Profil" },
  { href: "#lokasi", label: "Lokasi" },
];

export const buildWhatsAppUrl = (
  message = `Halo, saya mau pesan ${umkmInfo.name}.`,
  number = umkmInfo.whatsapp.primary.number,
) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
