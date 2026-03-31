import { ArrowDownRight, ArrowUpRight, Pencil, Save, Trash2, X } from "lucide-react";
import { useState } from "react";

export default function TransactionItem({ transaction, onDelete, onUpdate }) {
  const isIncome = transaction.type === "income";

  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(
    transaction.description || ""
  );
  const [editAmount, setEditAmount] = useState(
    transaction.amount
      ? new Intl.NumberFormat("es-CO").format(Number(transaction.amount))
      : ""
  );
  const [editType, setEditType] = useState(transaction.type || "income");
  const [errors, setErrors] = useState({
    description: "",
    amount: "",
  });

  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 2,
    }).format(value);

  const formatDate = (date) => {
    if (!date) return "Sin fecha";

    const d = new Date(date);

    return d.toLocaleDateString("es-CO", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "";

    const d = new Date(date);

    return d.toLocaleTimeString("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    const onlyText = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");
    setEditDescription(onlyText);

    setErrors((prev) => ({
      ...prev,
      description: "",
    }));
  };

  const handleAmountChange = (e) => {
    const value = e.target.value;
    const onlyNumbers = value.replace(/\D/g, "");
    const formatted = onlyNumbers
      ? new Intl.NumberFormat("es-CO").format(Number(onlyNumbers))
      : "";

    setEditAmount(formatted);

    setErrors((prev) => ({
      ...prev,
      amount: "",
    }));
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditDescription(transaction.description || "");
    setEditAmount(
      transaction.amount
        ? new Intl.NumberFormat("es-CO").format(Number(transaction.amount))
        : ""
    );
    setEditType(transaction.type || "income");
    setErrors({
      description: "",
      amount: "",
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditDescription(transaction.description || "");
    setEditAmount(
      transaction.amount
        ? new Intl.NumberFormat("es-CO").format(Number(transaction.amount))
        : ""
    );
    setEditType(transaction.type || "income");
    setErrors({
      description: "",
      amount: "",
    });
  };

  const handleSave = () => {
    const newErrors = {
      description: "",
      amount: "",
    };

    const cleanDescription = editDescription.trim();
    const rawAmount = editAmount.replace(/\./g, "");

    if (!cleanDescription) {
      newErrors.description = "La descripción es obligatoria.";
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(cleanDescription)) {
      newErrors.description =
        "La descripción solo puede contener letras y espacios.";
    }

    if (!rawAmount) {
      newErrors.amount = "El monto es obligatorio.";
    } else if (Number(rawAmount) <= 0) {
      newErrors.amount = "El monto debe ser mayor que 0.";
    }

    setErrors(newErrors);

    if (newErrors.description || newErrors.amount) return;

    onUpdate(transaction.id, {
      description: cleanDescription,
      amount: Number(rawAmount),
      type: editType,
    });

    setIsEditing(false);
  };

  return (
    <article className="rounded-2xl border border-slate-700 bg-slate-800/90 p-4 transition hover:border-slate-600 hover:bg-slate-800">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div
            className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isIncome
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-rose-500/15 text-rose-300"
              }`}
          >
            {isIncome ? (
              <ArrowUpRight size={20} />
            ) : (
              <ArrowDownRight size={20} />
            )}
          </div>

          <div className="min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <input
                    type="text"
                    value={editDescription}
                    onChange={handleDescriptionChange}
                    className={`w-full rounded-xl border px-3 py-2 text-sm text-white outline-none transition ${errors.description
                      ? "border-red-500 bg-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
                      : "border-slate-600 bg-slate-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                      }`}
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={editAmount}
                    onChange={handleAmountChange}
                    className={`w-full rounded-xl border px-3 py-2 text-sm text-white outline-none transition ${errors.amount
                      ? "border-red-500 bg-red-500/10 focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
                      : "border-slate-600 bg-slate-900 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                      }`}
                  />
                  {errors.amount && (
                    <p className="mt-1 text-xs text-red-400">{errors.amount}</p>
                  )}
                </div>

                <div>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value)}
                    className="w-full rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                  >
                    <option value="income">Ingreso</option>
                    <option value="expense">Gasto</option>
                  </select>
                </div>

                <p className="text-xs text-slate-500">
                  {formatDate(transaction.date)} • {formatTime(transaction.date)}
                </p>
              </div>
            ) : (
              <>
                <h3 className="truncate font-semibold text-white">
                  {transaction.description}
                </h3>

                <p className="text-sm text-slate-400">
                  {isIncome ? "Ingreso" : "Gasto"}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(transaction.date)} • {formatTime(transaction.date)}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="rounded-xl p-2 text-emerald-300 transition hover:bg-slate-700 hover:text-emerald-200"
                title="Guardar"
              >
                <Save size={18} />
              </button>

              <button
                onClick={handleCancel}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-700 hover:text-white"
                title="Cancelar"
              >
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <span
                className={`font-bold ${isIncome ? "text-emerald-300" : "text-rose-300"
                  }`}
              >
                {isIncome ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </span>

              <button
                onClick={handleEdit}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-700 hover:text-violet-300"
                title="Editar"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => onDelete(transaction.id)}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-700 hover:text-white"
                title="Eliminar"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
