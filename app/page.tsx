import { mockEmpresas, mockOportunidades, mockIdeas } from "../data/mock";

export default function DashboardPage() {
  const abiertas = mockOportunidades.filter(
    (o) => o.estado !== "cerrado_ganado" && o.estado !== "cerrado_perdido"
  );
  const porLinea = mockOportunidades.reduce<Record<string, number>>((acc, o) => {
    acc[o.linea_negocio] = (acc[o.linea_negocio] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Dashboard
          </h2>
          <p className="text-sm text-slate-400">
            Vista rápida del radar de oportunidades de North.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-xs uppercase text-slate-400 mb-1">
            Empresas registradas
          </p>
          <p className="text-3xl font-semibold">{mockEmpresas.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-xs uppercase text-slate-400 mb-1">
            Oportunidades activas
          </p>
          <p className="text-3xl font-semibold">{abiertas.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <p className="text-xs uppercase text-slate-400 mb-1">
            Ideas en backlog
          </p>
          <p className="text-3xl font-semibold">{mockIdeas.length}</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <h3 className="text-sm font-semibold mb-3">Oportunidades por línea de negocio</h3>
          <div className="space-y-2 text-sm">
            {Object.entries(porLinea).map(([linea, count]) => (
              <div key={linea} className="flex items-center justify-between">
                <span className="capitalize text-slate-300">{linea.replace("_", " ")}</span>
                <span className="text-slate-100 font-medium">{count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
          <h3 className="text-sm font-semibold mb-3">Últimas oportunidades</h3>
          <div className="space-y-3 text-sm">
            {mockOportunidades.slice(0, 4).map((o) => (
              <div key={o.id} className="border border-slate-800/80 rounded-lg p-3">
                <p className="font-medium text-slate-100">{o.nombre_oportunidad}</p>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {o.descripcion_dolor}
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Empresa: <span className="text-slate-300">{o.empresa_nombre}</span> · Estado:{" "}
                  <span className="capitalize">{o.estado.replace("_", " ")}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
