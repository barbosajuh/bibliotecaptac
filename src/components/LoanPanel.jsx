import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LoanPanel({ loanedBooks = [], reservedIds = [], onReturn }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Livros emprestados / reservados</CardTitle>
      </CardHeader>
      <CardContent>
        {loanedBooks.length === 0 ? (
          <p className="text-sm text-purple-700/75 dark:text-purple-300/75">
            Nenhum livro emprestado ou reservado no momento.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {loanedBooks.map((book) => {
              const isReserved = reservedIds.includes(book.id);
              return (
                <li
                  key={book.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-purple-200/80 dark:border-purple-800/70 bg-purple-50/60 dark:bg-purple-900/30 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{book.title}</p>
                    <p className="text-xs text-purple-700/75 dark:text-purple-300/75">
                      {isReserved ? "Reservado por e-mail" : "Emprestado"}
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => onReturn(book.id)}
                    className="shrink-0 border-purple-300 text-purple-800 hover:bg-purple-100 dark:border-purple-700 dark:text-purple-200 dark:hover:bg-purple-900"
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