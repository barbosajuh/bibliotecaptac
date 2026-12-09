import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function hasSimpleValidEmail(value) {
  const trimmed = value.trim();
  const atIndex = trimmed.indexOf("@");
  if (atIndex <= 0) return false;
  const domainPart = trimmed.slice(atIndex + 1);
  return domainPart.includes(".") && !domainPart.endsWith(".");
}

export function ReservationForm({ books = [], onReserve }) {
  const [email, setEmail] = useState("");
  const [selectedBookId, setSelectedBookId] = useState("");
  const [error, setError] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim();

    if (!hasSimpleValidEmail(cleanEmail)) {
      setError("Informe um e-mail válido para solicitar a reserva.");
      setSubmittedMessage("");
      return;
    }

    if (!selectedBookId) {
      setError("Selecione qual livro você deseja reservar.");
      setSubmittedMessage("");
      return;
    }

    const chosenBook = books.find((b) => String(b.id) === String(selectedBookId));
    if (!chosenBook) {
      setError("Livro selecionado inválido.");
      setSubmittedMessage("");
      return;
    }

    setError("");
    setSubmittedMessage(
      `Reserva registrada para ${cleanEmail} — livro "${chosenBook.title}".`
    );
    setEmail("");
    setSelectedBookId("");

    if (onReserve) {
      onReserve({ email: cleanEmail, book: chosenBook });
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Reservar livro por e-mail</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <div className="space-y-1">
            <label
              htmlFor="reserve-email"
              className="text-sm font-medium text-purple-900 dark:text-purple-200"
            >
              Seu e-mail
            </label>
            <Input
              id="reserve-email"
              type="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
                if (submittedMessage) setSubmittedMessage("");
              }}
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="reserve-book"
              className="text-sm font-medium text-purple-900 dark:text-purple-200"
            >
              Qual livro deseja reservar?
            </label>
            <select
              id="reserve-book"
              value={selectedBookId}
              onChange={(e) => {
                setSelectedBookId(e.target.value);
                if (error) setError("");
                if (submittedMessage) setSubmittedMessage("");
              }}
              className="flex h-9 w-full rounded-md border border-purple-300 bg-white/80 px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 dark:border-purple-700 dark:bg-purple-950/60 dark:text-purple-100"
            >
              <option value="">Selecione um livro...</option>
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title} ({book.author})
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          {submittedMessage && (
            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              {submittedMessage}
            </p>
          )}

          <Button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            Confirmar reserva
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}