import { useEffect, useMemo, useState } from 'react';
import type { Artwork } from '@/lib/artworks';
import ArtworkCard from './ArtworkCard';
import ArtworkModal from './ArtworkModal';
import ScrollScrubCard from './ScrollScrubCard';

type Props = {
  artworks: Artwork[];
  filters?: readonly string[];
  shopMode?: boolean;
};

export default function ArtworkGrid({ artworks, filters = ['All'], shopMode = false }: Props) {
  const [activeFilter, setActiveFilter] = useState(filters[0] ?? 'All');
  const [selected, setSelected] = useState<Artwork | null>(null);
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      if (window.matchMedia('(min-width: 1280px)').matches) setColumns(4);
      else if (window.matchMedia('(min-width: 1024px)').matches) setColumns(3);
      else if (window.matchMedia('(min-width: 640px)').matches) setColumns(2);
      else setColumns(1);
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const visibleArtworks = useMemo(() => {
    if (activeFilter === 'All') return artworks;
    return artworks.filter((artwork) => artwork.medium.toLowerCase().includes(activeFilter.toLowerCase()));
  }, [activeFilter, artworks]);

  return (
    <>
      {filters.length > 1 && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`border px-4 py-2 text-xs uppercase tracking-[.18em] transition ${
                activeFilter === filter
                  ? 'border-gold bg-gold text-black'
                  : 'border-white/12 text-muted hover:border-gold/70 hover:text-gold-soft'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleArtworks.map((artwork, index) => {
          const column = index % columns;

          return (
            <ScrollScrubCard key={artwork.title} column={column} columns={columns}>
              <ArtworkCard artwork={artwork} onOpen={setSelected} shopMode={shopMode} />
            </ScrollScrubCard>
          );
        })}
      </div>
      <ArtworkModal artwork={selected} onClose={() => setSelected(null)} />
    </>
  );
}
