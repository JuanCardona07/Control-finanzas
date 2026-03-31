import { ArrowDownRight, ArrowUpRight, Trash2 } from "lucide-react";

export default function TransactionItem({ transaction, onDelete }) {
  const isIncome = transaction.type === "income";

  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 2,
    }).format(value);

  return (
    <article className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-800/90 p-4 transition hover:border-slate-600 hover:bg-slate-800">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${isIncome
            ? "bg-emerald-500/15 text-emerald-300"
            : "bg-rose-500/15 text-rose-300"
            }`}
        >
          {isIncome ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
        </div>

        <div>
          <h3 className="font-semibold text-white">{transaction.description}</h3>
          <p className="text-sm text-slate-400">
            {isIncome ? "Ingreso" : "Gasto"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`font-bold ${isIncome ? "text-emerald-300" : "text-rose-300"
            }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </span>

        <button
          onClick={() => onDelete(transaction.id)}
          className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-700 hover:text-white"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}
