import { mockIdeas } from "../../data/mock";

export default function IdeasPage() {
  return (
    <div className="space-y-4">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight">Ideas</h2>
        <p className="text-sm text-slate-400">
          Backlog de ideas para North basadas en conversaciones y observaciones.
        </p>
      </header>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {mockIdeas.map((idea) => (
          <div
            key={idea.id}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm"
          >
            <p className="text-xs uppercase text-slate-400 mb-1">
              {idea.categoria} · Potencial {idea.potencial}
            </p>
            <p className="font-medium text-slate-100">{idea.idea}</p>
            {idea.notas && (
              <p className="text-xs text-slate-400 mt-2">{idea.notas}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
