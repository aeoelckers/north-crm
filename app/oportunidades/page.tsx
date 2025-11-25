import { mockOportunidades } from "../../data/mock";

const columnas = [
  { id: "backlog", label: "Backlog" },
  { id: "analizando", label: "Analizando" },
  { id: "conversacion", label: "En conversación" },
  { id: "propuesta", label: "Propuesta" },
  { id: "piloto", label: "Piloto" },
  { id: "cerrado_ganado", label: "Cerrado ganado" },
];

export default function OportunidadesPage() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight">Oportunidades</h2>
        <p className="text-sm text-slate-400">
          Pipeline simple de oportunidades detectadas a partir de conversaciones, ferias y clientes.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
        {columnas.map((col) => (
          <div
            key={col.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex flex-col min-h-[220px]"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold uppercase text-slate-300">
                {col.label}
              </h3>
              <span className="text-xs text-slate-500">
                {
                  mockOportunidades.filter((o) => o.estado === col.id)
                    .length
                }
              </span>
            </div>
            <div className="space-y-2 text-xs flex-1 overflow-y-auto pr-1">
              {mockOportunidades
                .filter((o) => o.estado === col.id)
                .map((o) => (
                  <div
                    key={o.id}
                    className="border border-slate-800/80 rounded-lg p-2 bg-slate-900/80"
                  >
                    <p className="font-medium text-slate-100 text-[11px]">
                      {o.nombre_oportunidad}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">
                      {o.descripcion_dolor}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {o.empresa_nombre}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Línea:{" "}
                      <span className="capitalize">
                        {o.linea_negocio.replace("_", " ")}
                      </span>
                    </p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
