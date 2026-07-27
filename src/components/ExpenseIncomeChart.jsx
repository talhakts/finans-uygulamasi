import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { categoryColors } from "../data/dummyData";

export function ExpenseIncomeChart({ transactions }) {
  const [activeTab, setActiveTab] = useState("expense");

  // Filter transactions
  const expenses = transactions.filter(t => t.type === "expense");
  const incomes = transactions.filter(t => t.type === "income");

  // Group by category
  const groupByCategory = (items) => {
    const grouped = items.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = 0;
      }
      acc[curr.category] += curr.amount;
      return acc;
    }, {});
    
    return Object.keys(grouped).map(key => ({
      name: key,
      value: grouped[key]
    })).sort((a, b) => b.value - a.value);
  };

  const expenseData = groupByCategory(expenses);
  const incomeData = groupByCategory(incomes);
  const currentData = activeTab === "expense" ? expenseData : incomeData;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-sm border border-slate-200 p-3 rounded-xl shadow-lg">
          <p className="font-medium text-slate-700">{payload[0].name}</p>
          <p className="text-slate-900 font-bold">
            ₺{payload[0].value.toLocaleString("tr-TR")}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm rounded-2xl p-5 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-slate-800">Kategori Dağılımı</h3>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab("expense")}
            className={`px-3 py-1 text-sm rounded-md transition-all ${
              activeTab === "expense" 
                ? "bg-white shadow-sm text-slate-900 font-medium" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Gider
          </button>
          <button
            onClick={() => setActiveTab("income")}
            className={`px-3 py-1 text-sm rounded-md transition-all ${
              activeTab === "income" 
                ? "bg-white shadow-sm text-slate-900 font-medium" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Gelir
          </button>
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px] w-full">
        {currentData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={currentData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {currentData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={categoryColors[entry.name] || "#94a3b8"} 
                    className="transition-all duration-300 hover:opacity-80"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            Henüz veri yok.
          </div>
        )}
      </div>
    </div>
  );
}
