import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  WalletCards
} from "lucide-react"

export function FinanceCard({
  totalBalance,
  income,
  expense,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card className="p-0 border-slate-200/60 shadow-md rounded-2xl overflow-hidden bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-slate-500 font-medium text-sm">
                  Net Bakiye
                </span>
              </div>
              <WalletCards className="w-5 h-5 text-slate-400" />
            </div>

            <div className="space-y-1 mb-6">
              <div className="text-4xl font-semibold text-slate-900 tracking-tight">
                ₺{totalBalance.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <span>Güncel Durum</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col border-l border-slate-100">
            {/* Income */}
            <div className="p-5 bg-emerald-50/50 flex-1 border-b border-slate-100 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="font-medium text-slate-700">Toplam Gelir</span>
                </div>
                <span className="font-bold text-emerald-600">
                  ₺{income.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Expense */}
            <div className="p-5 bg-rose-50/50 flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-rose-100 rounded-lg">
                    <TrendingDown className="w-4 h-4 text-rose-600" />
                  </div>
                  <span className="font-medium text-slate-700">Toplam Gider</span>
                </div>
                <span className="font-bold text-rose-600">
                  ₺{expense.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
