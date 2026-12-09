import { BookCard } from "@/components/BookCard";

export function BookGrid({
  books,
  loanedIds = [],
  reservedIds = [],
  onBorrow,
  onCheckComplete,
}) {
  if (!books || books.length === 0) {
    return (
      <p className="text-sm text-purple-700/80 dark:text-purple-300/80 py-8 text-center">
        Nenhum livro encontrado para este gênero.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loanedIds.includes(book.id)}
          isReserved={reservedIds.includes(book.id)}
          onBorrow={onBorrow}
          onCheckComplete={onCheckComplete}
        />
      ))}
    </div>
  );
}