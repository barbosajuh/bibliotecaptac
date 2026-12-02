import { Button } from '@/components/ui/button';

export function FilterBar({ genres, activeGenre, onSelectGenre }) {
  return (
    <nav aria-label="Filtro por gênero" className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const isActive = activeGenre === genre;

        return (
          <Button
            key={genre}
            type="button"
            variant={isActive ? 'default' : 'outline'}
            size="sm"
            aria-pressed={isActive}
            onClick={() => onSelectGenre(genre)}
            className="focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {genre}
          </Button>
        );
      })}
    </nav>
  );
}