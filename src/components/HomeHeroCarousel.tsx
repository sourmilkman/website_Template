import { useEffect, useState } from 'react';

type Slide = {
  image: string;
  title: string;
};

type Props = {
  slides: Slide[];
};

const INTERVAL_MS = 5200;

export default function HomeHeroCarousel({ slides }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="absolute inset-y-0 right-0 h-full w-full overflow-hidden md:w-[68%]" data-hero-carousel>
      {slides.map((slide, slideIndex) => (
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          loading={slideIndex === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 h-full w-full object-cover object-[center_30%] transition-opacity duration-[3200ms] ease-[cubic-bezier(.16,1,.3,1)] ${
            slideIndex === index ? 'opacity-60' : 'opacity-0'
          }`}
        />
      ))}
      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[52%] bg-gradient-to-r from-ink via-ink/80 to-transparent" />
    </div>
  );
}
