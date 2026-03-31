import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDelete }) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Actividad reciente</p>
        <h2 className="text-2xl font-bold">Historial de transacciones</h2>
      </div>

      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
        {transactions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
            No hay transacciones registradas todavía.
          </div>
        ) : (
          transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}
