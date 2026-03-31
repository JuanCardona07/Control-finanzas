import { useMemo, useState } from "react";
import BalanceCard from "./components/BalanceCard";
import TransactionChart from "./components/TransactionChart";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const initialTransactions = [
];

export default function App() {
  const [transactions, setTransactions] = useState(initialTransactions);

  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [
      {
        id: crypto.randomUUID(),
        ...newTransaction,
      },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const balance = income - expense;

    return { income, expense, balance };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
        <header className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
            Finanzas personales
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Control de ingresos y gastos
          </h1>
          <p className="mt-2 max-w-2xl text-slate-400">
            Administra tus movimientos, visualiza tus gastos y mantén un mejor
            control de tu saldo de forma clara y moderna.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <BalanceCard totals={totals} />
            <TransactionForm onAddTransaction={addTransaction} />
          </div>

          <div className="space-y-6">
            <TransactionChart totals={totals} />
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
