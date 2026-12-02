export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
        <p>Seg a Sex: 08h às 20h · Sáb: 09h às 13h</p>
        <div className="flex items-center gap-4">
          <a
            href="#catalogo"
            className="hover:text-slate-900 dark:hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            Catálogo
          </a>
          <a
            href="#atendimento"
            className="hover:text-slate-900 dark:hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded"
          >
            Atendimento
          </a>
        </div>
      </div>
    </footer>
  );
}