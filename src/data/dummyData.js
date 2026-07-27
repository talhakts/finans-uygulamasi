export const dummyTransactions = [
  { id: 1, type: "income", category: "Maaş", amount: 25000, description: "Aylık maaş", date: "2026-07-01" },
  { id: 2, type: "expense", category: "Kira/Fatura", amount: 8000, description: "Ev kirası", date: "2026-07-02" },
  { id: 3, type: "expense", category: "Yemek", amount: 1500, description: "Market alışverişi", date: "2026-07-05" },
  { id: 4, type: "expense", category: "Ulaşım", amount: 600, description: "Yakıt", date: "2026-07-06" },
  { id: 5, type: "income", category: "Ek Gelir", amount: 2000, description: "Freelance iş", date: "2026-07-10" },
  { id: 6, type: "expense", category: "Eğlence", amount: 750, description: "Sinema ve yemek", date: "2026-07-12" },
  { id: 7, type: "expense", category: "Sağlık", amount: 400, description: "Eczane", date: "2026-07-15" },
  { id: 8, type: "expense", category: "Alışveriş", amount: 1200, description: "Kıyafet", date: "2026-07-18" }
];

export const incomeCategories = ["Maaş", "Ek Gelir", "Yatırım Geliri", "Diğer"];
export const expenseCategories = ["Yemek", "Ulaşım", "Kira/Fatura", "Eğlence", "Sağlık", "Alışveriş", "Diğer"];

// Kategori renkleri (pasta grafik için)
export const categoryColors = {
  "Maaş": "#10b981", // emerald-500
  "Ek Gelir": "#34d399", // emerald-400
  "Yatırım Geliri": "#059669", // emerald-600
  "Yemek": "#f43f5e", // rose-500
  "Ulaşım": "#f97316", // orange-500
  "Kira/Fatura": "#8b5cf6", // violet-500
  "Eğlence": "#ec4899", // pink-500
  "Sağlık": "#06b6d4", // cyan-500
  "Alışveriş": "#eab308", // yellow-500
  "Diğer": "#94a3b8" // slate-400
};
