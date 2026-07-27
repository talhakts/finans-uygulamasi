import { FinanceCard } from "./ui/finance-card";

export function SummaryCards({ totalIncome, totalExpense, balance }) {
  return (
    <div className="mb-8">
      <FinanceCard 
        totalBalance={balance} 
        income={totalIncome} 
        expense={totalExpense} 
      />
    </div>
  );
}
