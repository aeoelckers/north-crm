import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "North CRM",
  description: "CRM de oportunidades B2B para North",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="flex min-h-screen">
          <aside className="hidden md:flex w-60 flex-col border-r border-slate-800 bg-slate-900/40">
            <div className="px-4 py-4 border-b border-slate-800">
              <h1 className="text-xl font-semibold tracking-tight">
                NORTH <span className="text-sky-400">CRM</span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Radar de oportunidades B2B
              </p>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
              <a href="/" className="block px-3 py-2 rounded-lg hover:bg-slate-800/80">
                Dashboard
              </a>
              <a href="/empresas" className="block px-3 py-2 rounded-lg hover:bg-slate-800/80">
                Empresas
              </a>
              <a href="/oportunidades" className="block px-3 py-2 rounded-lg hover:bg-slate-800/80">
                Oportunidades
              </a>
              <a href="/ideas" className="block px-3 py-2 rounded-lg hover:bg-slate-800/80">
                Ideas
              </a>
            </nav>
            <div className="px-4 py-4 border-t border-slate-800 text-xs text-slate-500">
              Built for Agustín &amp; Pato – North
            </div>
          </aside>
          <main className="flex-1">
            <div className="md:hidden px-4 py-3 border-b border-slate-800 bg-slate-900/60">
              <h1 className="text-lg font-semibold tracking-tight">
                NORTH <span className="text-sky-400">CRM</span>
              </h1>
            </div>
            <div className="p-4 md:p-8">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
