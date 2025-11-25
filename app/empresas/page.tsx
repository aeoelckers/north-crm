import { mockEmpresas } from "../../data/mock";

export default function EmpresasPage() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight">Empresas</h2>
        <p className="text-sm text-slate-400">
          Lista de empresas detectadas como potenciales clientes o actores relevantes.
        </p>
      </header>
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-900/80 border-b border-slate-800 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">Rubro</th>
              <th className="px-4 py-2 text-left">Tipo</th>
              <th className="px-4 py-2 text-left">Tamaño</th>
              <th className="px-4 py-2 text-left">Notas</th>
            </tr>
          </thead>
          <tbody>
            {mockEmpresas.map((e) => (
              <tr key={e.id} className="border-b border-slate-800/80">
                <td className="px-4 py-2 text-slate-100">{e.nombre}</td>
                <td className="px-4 py-2 text-slate-300">{e.rubro}</td>
                <td className="px-4 py-2 text-slate-300">{e.tipo_cliente}</td>
                <td className="px-4 py-2 text-slate-300">{e.tamano}</td>
                <td className="px-4 py-2 text-slate-400">{e.notas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
