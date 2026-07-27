import { Trash2 } from "lucide-react";
import { cn } from "../lib/utils";
import { categoryColors } from "../data/dummyData";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TransactionList({ transactions, onDelete }) {
  // Sort by date descending
  const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm rounded-2xl flex flex-col h-full overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white/50">
        <h3 className="font-semibold text-slate-800">Son İşlemler</h3>
        <span className="text-xs font-medium bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full">
          {transactions.length} İşlem
        </span>
      </div>
      
      <div className="overflow-y-auto flex-1 p-0">
        {sortedTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400">
            <p>Henüz işlem bulunmuyor.</p>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[120px]">Tarih</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="hidden sm:table-cell">Açıklama</TableHead>
                <TableHead className="text-right">Tutar</TableHead>
                <TableHead className="w-[60px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedTransactions.map((t) => (
                <TableRow key={t.id} className="group hover:bg-slate-50 transition-colors">
                  <TableCell className="font-medium text-slate-500 text-xs">
                    {new Date(t.date).toLocaleDateString('tr-TR')}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-2 h-2 rounded-full" 
                        style={{ backgroundColor: categoryColors[t.category] || "#94a3b8" }}
                      />
                      <span className="font-medium text-slate-700">{t.category}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-slate-500 text-sm">
                    {t.description || "-"}
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-semibold",
                    t.type === "income" ? "text-emerald-500" : "text-rose-500"
                  )}>
                    {t.type === "income" ? "+" : "-"} ₺{t.amount.toLocaleString("tr-TR")}
                  </TableCell>
                  <TableCell>
                    <button 
                      onClick={() => onDelete(t.id)}
                      className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      title="Sil"
                    >
                      <Trash2 size={16} />
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
