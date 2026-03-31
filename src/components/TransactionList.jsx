import TransactionItem from "./TransactionItem";

export default function TransactionList({ transactions, onDelete, onUpdate }) {
  const getDateLabel = (date) => {
    if (!date) return "Sin fecha";

    const transactionDate = new Date(date);
    const today = new Date();
    const yesterday = new Date();

    yesterday.setDate(today.getDate() - 1);

    const isSameDay = (a, b) =>
      a.getDate() === b.getDate() &&
      a.getMonth() === b.getMonth() &&
      a.getFullYear() === b.getFullYear();

    if (isSameDay(transactionDate, today)) return "Hoy";
    if (isSameDay(transactionDate, yesterday)) return "Ayer";

    return transactionDate.toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const groupedTransactions = transactions.reduce((groups, transaction) => {
    const label = getDateLabel(transaction.date);

    if (!groups[label]) {
      groups[label] = [];
    }

    groups[label].push(transaction);
    return groups;
  }, {});

  const orderedGroups = Object.entries(groupedTransactions);

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Actividad reciente</p>
        <h2 className="text-2xl font-bold">Historial de transacciones</h2>
      </div>

      <div className="max-h-[420px] space-y-6 overflow-y-auto pr-1">
        {transactions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
            No hay transacciones registradas todavía.
          </div>
        ) : (
          orderedGroups.map(([groupLabel, items]) => (
            <div key={groupLabel}>
              <div className="sticky top-0 z-10 mb-3 bg-slate-900/95 py-2 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-violet-400">
                  {groupLabel}
                </h3>
              </div>

              <div className="space-y-3">
                {items.map((transaction) => (
                  <TransactionItem
                    key={transaction.id}
                    transaction={transaction}
                    onDelete={onDelete}
                    onUpdate={onUpdate}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
