import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function LoanPanel({ loanedBooks, onReturn }) {
  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
      <CardHeader>
        <CardTitle className="text-base text-slate-900 dark:text-slate-100">
          Empréstimos ativos
        </CardTitle>
      </CardHeader>

      <CardContent>
        {loanedBooks.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhum livro emprestado no momento.
          </p>
        ) : (
          <ul className="space-y-2">
            {loanedBooks.map((book) => {
              const { id, title, author } = book;
              return (
                <li
                  key={id}
                  className="flex items-center justify-between gap-2 py-2 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {author}
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onReturn(id)}
                    className="hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    Devolver
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}