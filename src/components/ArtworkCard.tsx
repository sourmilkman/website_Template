import type { Artwork } from '@/lib/artworks';

type Props = {
  artwork: Artwork;
  onOpen: (artwork: Artwork) => void;
  shopMode?: boolean;
};

export default function ArtworkCard({ artwork, onOpen, shopMode = false }: Props) {
  const isAvailable = artwork.status.toLowerCase() === 'available';

  return (
    <article className="group">
      <button
        type="button"
        onClick={() => onOpen(artwork)}
        className="block w-full overflow-hidden luxury-border bg-panel text-left shadow-luxury outline-none transition duration-500 hover:-translate-y-1 hover:border-gold/70 focus-visible:border-gold"
      >
        <span className="block aspect-[4/5] overflow-hidden bg-black">
          <img
            src={artwork.image}
            alt={artwork.title}
            loading="lazy"
            width="900"
            height="1125"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </span>
        <span className="block p-4">
          <span className="serif-title block text-lg text-chalk">{artwork.title}</span>
          <span className="mt-2 block text-xs leading-5 text-muted">
            {artwork.medium}<br />
            {artwork.size} · {artwork.year}
          </span>
          {shopMode && (
            <span className="mt-4 flex items-center justify-between gap-3 text-xs uppercase tracking-[.16em]">
              <span className={isAvailable ? 'text-gold-soft' : 'text-muted'}>{artwork.status}</span>
              {isAvailable ? (
                <a
                  href={`/contact/?artwork=${encodeURIComponent(artwork.title)}`}
                  onClick={(event) => event.stopPropagation()}
                  className="border border-gold/50 px-3 py-2 text-gold-soft transition hover:bg-gold hover:text-black"
                >
                  Enquire
                </a>
              ) : (
                <span className="border border-white/10 px-3 py-2 text-muted">Sold</span>
              )}
            </span>
          )}
        </span>
      </button>
    </article>
  );
}
