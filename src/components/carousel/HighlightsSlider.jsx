import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { travelHighlights } from '../../data/content';
import SafeImage from '../ui/SafeImage';
import SectionHeader from '../ui/SectionHeader';

export default function HighlightsSlider() {
  const ref = useRef(null);
  const scroll = (dir) => {
    ref.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white border-y border-sand-border" id="highlights">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Seasonal celebrations"
            title="Travel Highlights"
            description="Living festivals of Sal blossom, harvest drums, mud-wall art, and winter river fairs."
          />
          <div className="flex gap-2 shrink-0 mb-12">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full border border-stone-300 hover:bg-forest hover:text-white flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full border border-stone-300 hover:bg-forest hover:text-white flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={ref} className="flex gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4">
          {travelHighlights.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="snap-start shrink-0 w-[260px] sm:w-[280px] aspect-[3/4] relative rounded-2xl overflow-hidden group"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackLabel={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#C65D3A] text-white text-[10px] uppercase tracking-wider font-bold drop-shadow-sm">
                  {item.season}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white translate-y-2 group-hover:translate-y-0 transition">
                <p className="text-sm text-[#D99B26] font-semibold drop-shadow-sm">{item.badge}</p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold leading-tight mt-1 text-[#FFFFFF] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" style={{ color: '#FFFFFF' }}>{item.title}</h3>
                <p className="text-sm text-[#FFF9E6] mt-2 line-clamp-2 opacity-0 group-hover:opacity-100 transition drop-shadow-sm" style={{ color: '#FFF9E6' }}>
                  {item.description}
                </p>
                <Link
                  to={item.href}
                  className="mt-3 inline-flex items-center gap-1 text-base font-semibold text-white drop-shadow-sm"
                >
                  Explore Festival Walks
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
