import { useState } from 'react';
import { books, genres } from '@/data/books';
import { eventBus } from '@/lib/eventBus';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { BookGrid } from '@/components/BookGrid';
import { LoanPanel } from '@/components/LoanPanel';
import { ReservationForm } from '@/components/ReservationForm';
import { ActivityPanel } from '@/components/ActivityPanel';
import { Footer } from '@/components/Footer';

export default function App() {
  const [selectedGenre, setSelectedGenre] = useState('Todos');
  const [loanedIds, setLoanedIds] = useState([]);
  const [isDark, setIsDark] = useState(false);

  const filteredBooks =
    selectedGenre === 'Todos'
      ? books
      : books.filter((book) => book.genre === selectedGenre);

  const loanedBooks = books.filter((book) => loanedIds.includes(book.id));

  const handleSelectGenre = (genre) => {
    setSelectedGenre(genre);
    eventBus.emit('activity', `Filtro aplicado: ${genre}`);
  };

  const handleBorrowBook = (bookId) => {
    const targetBook = books.find((book) => book.id === bookId);
    if (!targetBook || !targetBook.available) return;

    setLoanedIds((prev) => {
      if (prev.includes(bookId)) return prev;
      return [...prev, bookId];
    });

    eventBus.emit('activity', `Livro emprestado: ${targetBook.title}`);
  };

  const handleReturnBook = (bookId) => {
    const targetBook = books.find((book) => book.id === bookId);
    setLoanedIds((prev) => prev.filter((id) => id !== bookId));

    if (targetBook) {
      eventBus.emit('activity', `Livro devolvido: ${targetBook.title}`);
    }
  };

  const handleReserveSubmit = (email) => {
    eventBus.emit('activity', `Reserva enviada por ${email}`);
  };

  const handleCheckComplete = (bookTitle, isAvailable) => {
    const statusText = isAvailable ? 'disponível' : 'indisponível';
    eventBus.emit('activity', `Consulta concluída: ${bookTitle} (${statusText})`);
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        <Header
          loansCount={loanedBooks.length}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

        <main id="catalogo" className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
          <FilterBar
            genres={genres}
            activeGenre={selectedGenre}
            onSelectGenre={handleSelectGenre}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2">
              <BookGrid
                books={filteredBooks}
                loanedIds={loanedIds}
                onBorrow={handleBorrowBook}
                onCheckComplete={handleCheckComplete}
              />
            </div>

            <aside id="atendimento" className="space-y-6">
              <LoanPanel loanedBooks={loanedBooks} onReturn={handleReturnBook} />
              <ReservationForm onReserve={handleReserveSubmit} />
              <ActivityPanel />
            </aside>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}