import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const genreBadgeColors = {
  'Ficção Científica': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200',
  História: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200',
  Programação: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
  Filosofia: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200',
  Fantasia: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200',
};

export function BookCard({ book, isLoaned, onBorrow, onCheckComplete }) {
  const { id, title, author, genre, pages, available } = book;

  const [checkStatus, setCheckStatus] = useState('idle');
  const [checkedAvailable, setCheckedAvailable] = useState(available);

  const handleCheckAvailability = () => {
    setCheckStatus('loading');

    // Simula resposta assíncrona com Promise e setTimeout para consulta de disponibilidade
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(available);
      }, 600);
    }).then((resultAvailable) => {
      setCheckedAvailable(resultAvailable);
      setCheckStatus('done');
      onCheckComplete?.(title, resultAvailable);
    });
  };

  const badgeStyle =
    genreBadgeColors[genre] ||
    'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200';

  return (
    <Card className="group flex flex-col justify-between bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 transition-shadow hover:shadow-md">
      <CardHeader className="space-y-3">
        <div
          className={`h-24 rounded-md flex items-center justify-center text-2xl font-bold transition-transform duration-200 group-hover:scale-[1.03] ${badgeStyle}`}
          aria-hidden="true"
        >
          {title.charAt(0)}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded ${badgeStyle}`}>
            {genre}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {`${pages} pág.`}
          </span>
        </div>

        <div>
          <CardTitle className="text-lg text-slate-900 dark:text-slate-100">
            {title}
          </CardTitle>
          <p className="text-sm text-slate-600 dark:text-slate-400">{author}</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCheckAvailability}
          disabled={checkStatus === 'loading'}
          className="w-full justify-start px-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {checkStatus === 'loading' ? 'Consultando...' : 'Consultar disponibilidade'}
        </Button>

        {checkStatus === 'done' && (
          <p className="text-xs px-2 text-slate-700 dark:text-slate-300">
            {checkedAvailable
              ? 'Disponível para empréstimo'
              : 'Indisponível no momento'}
          </p>
        )}
      </CardContent>

      <CardFooter>
        {!available ? (
          <Button type="button" disabled className="w-full">
            Indisponível
          </Button>
        ) : isLoaned ? (
          <Button type="button" variant="secondary" disabled className="w-full">
            Emprestado
          </Button>
        ) : (
          <Button
            type="button"
            onClick={() => onBorrow(id)}
            className="w-full hover:opacity-90 focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Emprestar
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}