import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Artwork } from '@/lib/artworks';

type Props = {
  artwork: Artwork | null;
  onClose: () => void;
};

export default function ArtworkModal({ artwork, onClose }: Props) {
  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/82 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden luxury-border bg-[#0e0d0b] shadow-luxury md:grid-cols-[1.15fr_.85fr]"
            initial={{ scale: 0.96, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 18 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <img src={artwork.image} alt={artwork.title} className="h-full max-h-[92vh] w-full object-contain bg-black" />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-white/15 text-chalk transition hover:border-gold hover:text-gold-soft"
                aria-label="Close artwork details"
              >
                <X size={18} />
              </button>
              <p className="text-xs uppercase tracking-[.24em] text-gold-soft">{artwork.category.replace('-', ' ')}</p>
              <h2 className="serif-title mt-3 text-4xl">{artwork.title}</h2>
              <dl className="mt-8 grid gap-4 text-sm text-muted">
                <div>
                  <dt className="text-xs uppercase tracking-[.18em] text-gold-soft">Medium</dt>
                  <dd className="mt-1">{artwork.medium}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[.18em] text-gold-soft">Size</dt>
                  <dd className="mt-1">{artwork.size}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[.18em] text-gold-soft">Year</dt>
                  <dd className="mt-1">{artwork.year}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[.18em] text-gold-soft">Status</dt>
                  <dd className="mt-1 capitalize">{artwork.status}{artwork.price ? ` · ${artwork.price}` : ''}</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
