import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

function hasSimpleValidEmail(value) {
  const trimmed = value.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 0) return false;

  const afterAt = trimmed.slice(atIndex + 1);
  return afterAt.includes('.') && !afterAt.startsWith('.') && !afterAt.endsWith('.');
}

export function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!hasSimpleValidEmail(email)) {
      setError('Digite seu e-mail para continuar.');
      setConfirmation('');
      return;
    }

    const cleanEmail = email.trim();
    setError('');
    setConfirmation(`Reserva registrada para ${cleanEmail}.`);
    setEmail('');
    onReserve?.(cleanEmail);
  };

  const handleChange = (event) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (error) {
      setError('');
    }
  };

  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
      <CardHeader>
        <CardTitle className="text-base text-slate-900 dark:text-slate-100">
          Reserva por e-mail
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="reservation-email"
              className="text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              E-mail do leitor
            </label>
            <Input
              id="reservation-email"
              type="email"
              value={email}
              onChange={handleChange}
              placeholder="leitor@exemplo.com"
              className="focus-visible:ring-2 focus-visible:ring-indigo-500"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          {confirmation && (
            <p className="text-xs text-emerald-700 dark:text-emerald-400">
              {confirmation}
            </p>
          )}

          <Button
            type="submit"
            className="w-full hover:opacity-90 focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Solicitar reserva
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}