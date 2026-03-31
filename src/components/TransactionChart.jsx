import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export default function TransactionChart({ totals }) {
  const data = [
    { name: "Ingresos", value: totals.income },
    { name: "Gastos", value: totals.expense },
  ];

  const COLORS = ["#34d399", "#fb7185"];

  const formatCurrency = (value) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 2,
    }).format(value);

  return (
    <section className="min-w-0 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/30">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Visualización</p>
        <h2 className="text-2xl font-bold">Distribución financiera</h2>
      </div>

      <div className="h-[320px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={105}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "16px",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-emerald-500/10 p-4 text-center">
          <p className="text-sm text-emerald-300">Ingresos</p>
          <p className="mt-1 font-bold text-emerald-200">
            {formatCurrency(totals.income)}
          </p>
        </div>

        <div className="rounded-2xl bg-rose-500/10 p-4 text-center">
          <p className="text-sm text-rose-300">Gastos</p>
          <p className="mt-1 font-bold text-rose-200">
            {formatCurrency(totals.expense)}
          </p>
        </div>
      </div>
    </section>
  );
}
