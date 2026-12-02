import { BookCard } from './BookCard';

export function BookGrid({ books, loanedIds, onBorrow, onCheckComplete }) {
  if (books.length === 0) {
    return (
      <p className="text-sm text-slate-600 dark:text-slate-400 py-8 text-center">
        Nenhum livro encontrado para este gênero.
      </p>
    );
  }

  return (
    <section
      aria-label="Catálogo de livros"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loanedIds.includes(book.id)}
          onBorrow={onBorrow}
          onCheckComplete={onCheckComplete}
        />
      ))}
    </section>
  );
}