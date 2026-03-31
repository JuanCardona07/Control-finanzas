import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";

export default function BalanceCard({ totals }) {
  const { income, expense, balance } = totals;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 2,
    }).format(value);

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Resumen financiero</p>
          <h2 className="text-2xl font-bold">Tu saldo actual</h2>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-300">
          <Wallet size={28} />
        </div>
      </div>

      <div className="mb-6 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-[1px]">
        <div className="rounded-2xl bg-slate-950/90 p-5">
          <p className="text-sm text-slate-400">Saldo disponible</p>
          <h3 className="mt-2 text-4xl font-extrabold tracking-tight">
            {formatCurrency(balance)}
          </h3>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-emerald-300">
            <ArrowUpCircle size={18} />
            <span className="text-sm font-medium">Ingresos</span>
          </div>
          <p className="text-2xl font-bold text-emerald-200">
            {formatCurrency(income)}
          </p>
        </div>

        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-4">
          <div className="mb-2 flex items-center gap-2 text-rose-300">
            <ArrowDownCircle size={18} />
            <span className="text-sm font-medium">Gastos</span>
          </div>
          <p className="text-2xl font-bold text-rose-200">
            {formatCurrency(expense)}
          </p>
        </div>
      </div>
    </section>
  );
}
