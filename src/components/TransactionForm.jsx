import { PlusCircle } from "lucide-react";
import { useState } from "react";

export default function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [errors, setErrors] = useState({
    description: "",
    amount: "",
  });

  const formatThousands = (value) => {
    if (!value) return "";
    return new Intl.NumberFormat("es-CO").format(Number(value));
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;

    const onlyText = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
    setDescription(onlyText);

    setErrors((prev) => ({
      ...prev,
      description: "",
    }));
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;

    const onlyNumbers = value.replace(/\D/g, "");

    const formattedValue = formatThousands(onlyNumbers);
    setAmount(formattedValue);

    setErrors((prev) => ({
      ...prev,
      amount: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {
      description: "",
      amount: "",
    };

    const cleanDescription = description.trim();
    const rawAmount = amount.replace(/\./g, "");

    if (!cleanDescription) {
      newErrors.description = "La descripción es obligatoria.";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(cleanDescription)) {
      newErrors.description = "La descripción solo puede contener letras y espacios.";
    }

    if (!rawAmount) {
      newErrors.amount = "El monto es obligatorio.";
    } else if (Number(rawAmount) <= 0) {
      newErrors.amount = "El monto debe ser mayor que 0.";
    }

    setErrors(newErrors);

    return !newErrors.description && !newErrors.amount;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const numericAmount = Number(amount.replace(/\./g, ""));

    onAddTransaction({
      description: description.trim(),
      amount: numericAmount,
      type,
    });

    setDescription("");
    setAmount("");
    setType("income");
    setErrors({
      description: "",
      amount: "",
    });
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Nuevo movimiento</p>
        <h2 className="text-2xl font-bold text-white">Agregar transacción</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block text-sm text-slate-300">
            Descripción
          </label>
          <input
            type="text"
            placeholder="Ej. Pago de nómina, mercado, transporte"
            value={description}
            onChange={handleDescriptionChange}
            className={`w-full rounded-2xl border px-4 py-3 text-white outline-none transition ${errors.description
              ? "border-red-500 bg-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
              : "border-slate-700 bg-slate-800 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
              }`}
          />
          {errors.description && (
            <p className="mt-2 text-sm text-red-400">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Monto</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Ej. 1.000"
            value={amount}
            onChange={handleAmountChange}
            className={`w-full rounded-2xl border px-4 py-3 text-white outline-none transition ${errors.amount
              ? "border-red-500 bg-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
              : "border-slate-700 bg-slate-800 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
              }`}
          />
          {errors.amount && (
            <p className="mt-2 text-sm text-red-400">{errors.amount}</p>
          )}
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
