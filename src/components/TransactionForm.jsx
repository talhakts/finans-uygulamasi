import { useState } from "react";
import { incomeCategories, expenseCategories } from "../data/dummyData";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(expenseCategories[0]);
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // Handle type change and reset category
  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(newType === "income" ? incomeCategories[0] : expenseCategories[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || amount <= 0) return;

    const newTransaction = {
      id: Date.now(),
      type,
      amount: parseFloat(amount),
      category,
      description,
      date
    };

    onAdd(newTransaction);

    // Reset form partially
    setAmount("");
    setDescription("");
  };

  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm rounded-2xl p-5">
      <h3 className="font-semibold text-slate-800 mb-5">Yeni İşlem Ekle</h3>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type Selector */}
        <div className="flex bg-slate-100/80 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => handleTypeChange("expense")}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              type === "expense" 
                ? "bg-white shadow-sm text-rose-600" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Gider
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange("income")}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              type === "income" 
                ? "bg-white shadow-sm text-emerald-600" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Gelir
          </button>
        </div>

        {/* Amount & Date */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Tutar (₺)</Label>
            <Input 
              type="number"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>
          <div className="space-y-2">
            <Label>Tarih</Label>
            <Input 
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Kategori</Label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {(type === "income" ? incomeCategories : expenseCategories).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label>Açıklama (Opsiyonel)</Label>
          <Input 
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Market, kira vb."
          />
        </div>

        <Button 
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium mt-2"
        >
          İşlemi Kaydet
        </Button>
      </form>
    </div>
  );
}
