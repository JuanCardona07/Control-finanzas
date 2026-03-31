import { useEffect, useMemo, useState } from "react";
import BalanceCard from "./components/BalanceCard";
import TransactionChart from "./components/TransactionChart";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const initialTransactions = [];

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {
      try {
        return JSON.parse(savedTransactions);
      } catch (error) {
        console.error("Error al leer las transacciones desde localStorage:", error);
        return initialTransactions;
      }
    }

    return initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [
      {
        id:
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : Date.now().toString(),
        date: new Date().toISOString(),
        ...newTransaction,
      },
      ...prev,
    ]);
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            ...updatedData,
          }
          : item
      )
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const clearData = () => {
    const confirmed = window.confirm(
      "¿Seguro que quieres eliminar todas las transacciones?"
    );

    if (!confirmed) return;

    localStorage.removeItem("transactions");
    setTransactions([]);
  };

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort(
      (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
    );
  }, [transactions]);

  const totals = useMemo(() => {
    const income = sortedTransactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const expense = sortedTransactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const balance = income - expense;

    return { income, expense, balance };
  }, [sortedTransactions]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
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
          </div>

          <button
            onClick={clearData}
            className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
          >
            Limpiar datos
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <BalanceCard totals={totals} />
            <TransactionForm onAddTransaction={addTransaction} />
          </div>

          <div className="space-y-6">
            <TransactionChart totals={totals} />
            <TransactionList
              transactions={sortedTransactions}
              onDelete={deleteTransaction}
              onUpdate={updateTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
