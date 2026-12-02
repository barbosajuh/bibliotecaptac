import { Button } from '@/components/ui/button';

export function Header({ loansCount, isDark, onToggleTheme }) {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Acervo Central
          </span>
          {/* Texto de apoio oculto em telas pequenas conforme RF2 */}
          <span className="hidden sm:inline text-sm text-slate-500 dark:text-slate-400">
            Catálogo e empréstimos digitais
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
            {`Empréstimos (${loansCount})`}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            className="focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {isDark ? 'Tema claro' : 'Tema escuro'}
          </Button>
        </div>
      </div>
    </header>
  );
}