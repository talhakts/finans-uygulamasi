import { useState } from "react";
import { dummyTransactions } from "./data/dummyData";
import { SummaryCards } from "./components/SummaryCards";
import { ExpenseIncomeChart } from "./components/ExpenseIncomeChart";
import { TransactionList } from "./components/TransactionList";
import { TransactionForm } from "./components/TransactionForm";
import { WalletCards } from "lucide-react";

function App() {
  const [transactions, setTransactions] = useState(dummyTransactions);

  // Calculate totals
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);
    
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);
    
  const balance = totalIncome - totalExpense;

  // Handlers
  const handleAddTransaction = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-100 via-slate-50 to-slate-200 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 p-2.5 rounded-xl text-white shadow-md">
              <WalletCards size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Finans Takip</h1>
              <p className="text-sm text-slate-500 font-medium">Kişisel Bütçe Yönetimi</p>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main>
          {/* Top: Summary Cards */}
          <SummaryCards 
            totalIncome={totalIncome} 
            totalExpense={totalExpense} 
            balance={balance} 
          />

          {/* Middle/Bottom: Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (Charts & Add Form) */}
            <div className="lg:col-span-1 flex flex-col gap-6 h-full">
              <TransactionForm onAdd={handleAddTransaction} />
              
              <div className="flex-1">
                <ExpenseIncomeChart transactions={transactions} />
              </div>
            </div>

            {/* Right Column (Transaction List) */}
            <div className="lg:col-span-2 h-[700px]">
              <TransactionList 
                transactions={transactions} 
                onDelete={handleDeleteTransaction} 
              />
            </div>
            
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
