import { Button } from "@/components/ui/button";

export function Header({ loansCount, isDark, onToggleTheme }) {
  return (
    <header className="border-b border-purple-200 dark:border-purple-900/70 bg-white/90 dark:bg-purple-950/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold tracking-tight text-purple-900 dark:text-purple-200">
            Acervo Central
          </span>
          <span className="hidden sm:inline text-sm text-purple-600/80 dark:text-purple-300/70">
            Catálogo e empréstimos digitais
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/80 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-700">
            {`Empréstimos (${loansCount})`}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onToggleTheme}
            className="border-purple-300 text-purple-800 hover:bg-purple-100 dark:border-purple-700 dark:text-purple-200 dark:hover:bg-purple-900 focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            {isDark ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}