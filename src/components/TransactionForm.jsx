import { PlusCircle } from "lucide-react";
import { useState } from "react";

export default function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount || Number(amount) <= 0) return;

    onAddTransaction({
      description: description.trim(),
      amount: Number(amount),
      type,
    });

    setDescription("");
    setAmount("");
    setType("income");
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Nuevo movimiento</p>
        <h2 className="text-2xl font-bold">Agregar transacción</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm text-slate-300">
            Descripción
          </label>
          <input
            type="text"
            placeholder="Ej. Pago de nómina, mercado, transporte..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Monto</label>
          <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Tipo</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
          >
            <option value="income">Ingreso</option>
            <option value="expense">Gasto</option>
          </select>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-500 active:scale-[0.99]"
        >
          <PlusCircle size={18} />
          Agregar transacción
        </button>
      </form>
    </section>
  );
}
