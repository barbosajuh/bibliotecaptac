import { useState } from "react";
import { books, genres } from "@/data/books";
import { eventBus } from "@/lib/eventBus";
import { Header } from "@/components/Header";
import { FilterBar } from "@/components/FilterBar";
import { BookGrid } from "@/components/BookGrid";
import { LoanPanel } from "@/components/LoanPanel";
import { ReservationForm } from "@/components/ReservationForm";
import { ActivityPanel } from "@/components/ActivityPanel";
import { Footer } from "@/components/Footer";

export function App() {
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [loanedIds, setLoanedIds] = useState([]);
  const [reservedIds, setReservedIds] = useState([]);
  const [isDark, setIsDark] = useState(false);

  const filteredBooks =
    selectedGenre === "Todos"
      ? books
      : books.filter((book) => book.genre === selectedGenre);

  const activeIds = Array.from(new Set([...loanedIds, ...reservedIds]));
  const loanedBooks = books.filter((book) => activeIds.includes(book.id));

  function handleSelectGenre(genre) {
    setSelectedGenre(genre);
    eventBus.emit("activity", `Filtro aplicado: ${genre}`);
  }

  function handleBorrow(bookId) {
    const book = books.find((item) => item.id === bookId);
    if (
      !book ||
      !book.available ||
      loanedIds.includes(bookId) ||
      reservedIds.includes(bookId)
    ) {
      return;
    }

    setLoanedIds((prev) => [...prev, bookId]);
    eventBus.emit("activity", `Empréstimo: "${book.title}"`);
  }

  function handleReturn(bookId) {
    const book = books.find((item) => item.id === bookId);
    setLoanedIds((prev) => prev.filter((id) => id !== bookId));
    setReservedIds((prev) => prev.filter((id) => id !== bookId));
    eventBus.emit(
      "activity",
      `Devolução: "${book ? book.title : `Livro #${bookId}`}"`
    );
  }

  function handleReserve({ email, book }) {
    if (!reservedIds.includes(book.id)) {
      setReservedIds((prev) => [...prev, book.id]);
    }

    const activeTitles = loanedBooks.map((item) => item.title);
    const extras =
      activeTitles.length > 0
        ? ` | Emprestados no momento: ${activeTitles.join(", ")}`
        : "";

    eventBus.emit(
      "activity",
      `Reserva: ${email} reservou "${book.title}"${extras}`
    );
  }

  function handleCheckComplete(book, availableNow) {
    eventBus.emit(
      "activity",
      `Consulta: "${book.title}" (${availableNow ? "Disponível" : "Indisponível"})`
    );
  }

  function handleToggleTheme() {
    setIsDark((prev) => {
      const next = !prev;
      eventBus.emit("activity", `Tema alterado para ${next ? "escuro" : "claro"}`);
      return next;
    });
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen flex flex-col bg-purple-50/60 dark:bg-[#0f071a] text-purple-950 dark:text-purple-50 transition-colors">
        <Header
          loansCount={loanedBooks.length}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />

        <main
          id="catalogo"
          className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <section className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h1 className="text-2xl font-bold tracking-tight">Catálogo de Livros</h1>
              <FilterBar
                genres={genres}
                activeGenre={selectedGenre}
                onSelectGenre={handleSelectGenre}
              />
            </div>

            <BookGrid
              books={filteredBooks}
              loanedIds={loanedIds}
              reservedIds={reservedIds}
              onBorrow={handleBorrow}
              onCheckComplete={handleCheckComplete}
            />
          </section>

          <aside id="atendimento" className="space-y-6">
            <LoanPanel
              loanedBooks={loanedBooks}
              reservedIds={reservedIds}
              onReturn={handleReturn}
            />
            <ReservationForm books={books} onReserve={handleReserve} />
            <ActivityPanel />
          </aside>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;