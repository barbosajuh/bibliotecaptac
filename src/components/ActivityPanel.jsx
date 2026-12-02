import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { eventBus } from '@/lib/eventBus';

const MAX_ITEMS = 5;

export function ActivityPanel() {
  const [activities, setActivities] = useState([]);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const handleActivity = (message) => {
      setActivities((prev) => [
        { id: `${Date.now()}-${Math.random()}`, message },
        ...prev,
      ].slice(0, MAX_ITEMS));
    };

    const unsubscribe = eventBus.subscribe('activity', handleActivity);

    // Cancela a inscrição ao desmontar para não duplicar eventos
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base text-slate-900 dark:text-slate-100">
          Atividade recente
        </CardTitle>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen((prev) => !prev)}
          className="focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {isOpen ? 'Ocultar' : 'Mostrar'}
        </Button>
      </CardHeader>

      {isOpen && (
        <CardContent>
          {activities.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Nenhuma atividade registrada ainda.
            </p>
          ) : (
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {activities.map((item) => (
                <li key={item.id} className="truncate">
                  {item.message}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      )}
    </Card>
  );
}