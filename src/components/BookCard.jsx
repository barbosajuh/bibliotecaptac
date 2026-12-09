import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function BookCard({
  book,
  isLoaned = false,
  isReserved = false,
  onBorrow,
  onCheckComplete,
}) {
  const [checkStatus, setCheckStatus] = useState("idle"); // 'idle' | 'loading' | 'done'
  const [imgError, setImgError] = useState(false);

  const isCurrentlyAvailable = book.available && !isLoaned && !isReserved;

  function handleCheckAvailability() {
    if (checkStatus === "loading") return;
    setCheckStatus("loading");

    new Promise((resolve) => {
      setTimeout(() => {
        resolve(isCurrentlyAvailable);
      }, 600);
    }).then((availableNow) => {
      setCheckStatus("done");
      if (onCheckComplete) {
        onCheckComplete(book, availableNow);
      }
    });
  }

  return (
    <Card className="flex flex-col justify-between overflow-hidden">
      <div>
        {book.cover && !imgError ? (
          <div className="w-full h-56 overflow-hidden bg-purple-100 dark:bg-purple-900/50 border-b border-purple-200/70 dark:border-purple-800/70">
            <img
              src={book.cover}
              alt={`Capa do livro ${book.title}`}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ) : (
          <div className="w-full h-56 flex items-center justify-center bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200 font-bold text-3xl">
            {book.title.charAt(0)}
          </div>
        )}

        <CardHeader className="pb-2">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900/70 dark:text-purple-200">
              {book.genre}
            </span>
            <span className="text-xs text-purple-700/75 dark:text-purple-300/75">
              {book.pages} págs.
            </span>
          </div>
          <CardTitle className="text-lg leading-snug">{book.title}</CardTitle>
          <p className="text-sm text-purple-700/80 dark:text-purple-300/80">
            {book.author}
          </p>
        </CardHeader>

        <CardContent className="pt-0 pb-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span
              className={
                !isCurrentlyAvailable
                  ? "text-rose-600 dark:text-rose-400 font-medium"
                  : "text-emerald-700 dark:text-emerald-400 font-medium"
              }
            >
              {isReserved
                ? "Reservado (Indisponível)"
                : isLoaned
                ? "Emprestado (Indisponível)"
                : !book.available
                ? "Indisponível"
                : "Disponível"}
            </span>

            <button
              type="button"
              onClick={handleCheckAvailability}
              className="text-purple-700 dark:text-purple-300 underline hover:text-purple-900 dark:hover:text-purple-100 cursor-pointer"
            >
              {checkStatus === "loading"
                ? "Consultando..."
                : checkStatus === "done"
                ? "Disponibilidade conferida"
                : "Consultar disponibilidade"}
            </button>
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-2">
        {isReserved ? (
          <Button type="button" disabled className="w-full" variant="secondary">
            Reservado
          </Button>
        ) : isLoaned ? (
          <Button type="button" disabled className="w-full" variant="outline">
            Emprestado
          </Button>
        ) : !book.available ? (
          <Button type="button" disabled className="w-full" variant="secondary">
            Indisponível
          </Button>
        ) : (
          <Button
            type="button"
            onClick={() => onBorrow(book.id)}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            Emprestar
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}