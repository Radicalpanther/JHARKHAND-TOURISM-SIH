import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Landmark, TreePine } from 'lucide-react';
import { useEffect, useState } from 'react';
import SafeImage from '../ui/SafeImage';
import { spotName } from '../../lib/spots';

export default function DistrictCard({ district, onPrev, onNext, index, total }) {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [district.slug]);
  const images = district.images?.length ? district.images : ['/images/hero-bg.png'];
  const image = images[imgIndex % images.length];

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={district.slug}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 16 }}
        transition={{ duration: 0.28 }}
        className="bg-white rounded-2xl overflow-hidden border border-sand-border shadow-sm flex flex-col h-full"
      >
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <SafeImage
            src={image}
            alt={district.district}
            className="w-full h-full object-cover"
            fallbackLabel={district.district}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs uppercase tracking-widest text-[#D99B26] font-bold drop-shadow-sm">
              {district.division} Division
            </p>
            <h3
              className="font-heading text-2xl md:text-3xl font-bold leading-tight text-[#FFFFFF] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              style={{ color: '#FFFFFF' }}
            >
              {district.district}
            </h3>
          </div>
          {images.length > 1 && (
            <div className="absolute top-3 right-3 flex gap-1">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`w-2 h-2 rounded-full ${i === imgIndex % images.length ? 'bg-white' : 'bg-white/40'}`}
                  aria-label={`Image ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
          <p className="text-base text-[#1A2421] leading-relaxed line-clamp-3">{district.description}</p>

          <div className="mt-4 space-y-3">
            <div>
              <p className="text-base font-bold tracking-wide text-[#164A32] flex items-center gap-1.5 mb-1.5">
                <TreePine className="w-5 h-5" strokeWidth={1.75} /> Eco spots
              </p>
              <div className="flex flex-wrap gap-1.5">
                {district.eco_spots.map((spot) => (
                  <span key={spotName(spot)} className="px-2.5 py-1 rounded-full bg-moss/10 text-[#164A32] text-sm font-semibold">
                    {spotName(spot)}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-base font-bold tracking-wide text-[#164A32] flex items-center gap-1.5 mb-1.5">
                <Landmark className="w-5 h-5 text-[#C65D3A]" strokeWidth={1.75} /> Cultural spots
              </p>
              <div className="flex flex-wrap gap-1.5">
                {district.cultural_spots.map((spot) => (
                  <span
                    key={spotName(spot)}
                    className="px-2.5 py-1 rounded-full bg-terracotta/10 text-[#C65D3A] text-sm font-semibold"
                  >
                    {spotName(spot)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-sand-border">
            <div className="flex items-center gap-2">
              <button
                onClick={onPrev}
                className="w-9 h-9 rounded-full border border-sand-border hover:bg-forest hover:text-white flex items-center justify-center"
                aria-label="Previous district"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={onNext}
                className="w-9 h-9 rounded-full border border-sand-border hover:bg-forest hover:text-white flex items-center justify-center"
                aria-label="Next district"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] text-earth">
                {index + 1} / {total}
              </span>
            </div>
            <Link
              to={`/destinations/${district.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-forest hover:text-terracotta"
            >
              View Full District Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}
