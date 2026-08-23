import { useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import SafeImage from '../ui/SafeImage';
import SectionHeader from '../ui/SectionHeader';

const REELS = [
  {
    id: 'CrVKxSTgQ_d',
    title: 'Cascades of the Plateau',
    tag: 'Waterfalls',
    image: '/images/HUNDRU.webp',
    url: 'https://www.instagram.com/reel/CrVKxSTgQ_d/',
  },
  {
    id: 'Cu3u72zpsHP',
    title: 'Forest Trails & Wildlife',
    tag: 'Eco Trails',
    image: '/images/dalma wildlife.jfif',
    url: 'https://www.instagram.com/reel/Cu3u72zpsHP/',
  },
  {
    id: 'DHw33lyTimu',
    title: 'Living Tribal Culture',
    tag: 'Heritage',
    image: '/images/SOHRAI PAINTING.jpeg',
    url: 'https://www.instagram.com/reel/DHw33lyTimu/',
  },
  {
    id: 'DAA7i15B-nw',
    title: 'Sacred Temples & Festivals',
    tag: 'Culture',
    image: '/images/SARHUL.jpeg',
    url: 'https://www.instagram.com/reel/DAA7i15B-nw/',
  },
];

export default function ReelsSection() {
  const scroller = useRef(null);
  const [active, setActive] = useState(null);

  const scroll = (dir) => {
    scroller.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="py-20 lg:py-24 bg-[#F7F1E3] border-b border-sand-border" id="reels">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Stories in motion"
            title="Jharkhand Reels"
            description="Short films from waterfalls, sacred groves, and living craft villages — watch without leaving the trail."
          />
          <div className="flex gap-2 shrink-0 mb-12">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full border border-stone-300 hover:bg-forest hover:text-white flex items-center justify-center"
              aria-label="Previous reels"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full border border-stone-300 hover:bg-forest hover:text-white flex items-center justify-center"
              aria-label="Next reels"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={scroller} className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2">
          {REELS.map((reel) => (
            <article
              key={reel.id}
              className="snap-start shrink-0 w-[240px] sm:w-[260px] rounded-2xl overflow-hidden border-[3px] border-[#E8DFC8] bg-white shadow-sm group"
            >
              <button
                type="button"
                onClick={() => setActive(reel)}
                className="relative block w-full aspect-[9/16] overflow-hidden text-left"
              >
                <SafeImage
                  src={reel.image}
                  alt={reel.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel={reel.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#C65D3A] text-white text-[10px] uppercase tracking-wider font-bold">
                  {reel.tag}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-white/90 text-[#164A32] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="block font-heading text-lg font-bold leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    {reel.title}
                  </span>
                  <span className="block text-xs text-[#FFF9E6] mt-1">Watch reel</span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <Dialog.Root open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[80]" />
          <Dialog.Content className="fixed z-[90] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,420px)] rounded-3xl bg-black shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#164A32] text-white">
              <Dialog.Title className="font-heading font-bold text-sm truncate pr-4">
                {active?.title || 'Jharkhand Reel'}
              </Dialog.Title>
              <Dialog.Close asChild>
                <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C65D3A] flex items-center justify-center" aria-label="Close player">
                  <X className="w-4 h-4" />
                </button>
              </Dialog.Close>
            </div>
            {active && (
              <iframe
                title={active.title}
                src={`https://www.instagram.com/reel/${active.id}/embed`}
                className="w-full h-[min(78vh,680px)] bg-black"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
