import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { bentoDestinations } from '../../data/content';
import { usePersona } from '../../context/PersonaContext';
import SafeImage from '../ui/SafeImage';
import SectionHeader from '../ui/SectionHeader';

const PERSONA_SLUGS = {
  waterfall: ['ranchi', 'ramgarh'],
  forest: ['latehar', 'palamu', 'west-singhbhum'],
  spiritual: ['giridih'],
  art: ['ranchi'],
};

const titleVariants = {
  rest: { scale: 0.85, opacity: 0 },
  hover: { scale: 1.08, opacity: 1, transition: { duration: 0.3 } },
};

export default function BentoGallery() {
  const { personaId } = usePersona();
  const preferred = PERSONA_SLUGS[personaId] || [];

  return (
    <section className="py-24 lg:py-32 bg-cream" id="destinations">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <SectionHeader
            eyebrow="Curated eco sanctuaries"
            title="Popular Places"
            description="From 98-metre cascades to sacred summits — untouched biodiversity pockets across the plateau."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[220px]">
          {bentoDestinations.map((place, idx) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className={place.span || ''}
            >
              <motion.div className="h-full" initial="rest" whileHover="hover" animate="rest">
                <Link
                  to={`/destinations/${place.slug}`}
                  className={`relative block h-full rounded-2xl overflow-hidden border border-sand-border group ${
                    preferred.includes(place.slug) ? 'ring-2 ring-terracotta' : ''
                  }`}
                >
                  <SafeImage
                    src={place.image}
                    alt={place.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    fallbackLabel={place.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300" />

                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[10px] font-bold bg-[#C65D3A] text-[#FFFFFF] uppercase tracking-wider drop-shadow-sm">
                    {place.location}
                  </span>

                  <motion.div
                    variants={titleVariants}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
                  >
                    <p
                      className="text-sm text-[#FFF9E6] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] flex items-center gap-1.5 mb-2"
                      style={{ color: '#FFF9E6' }}
                    >
                      <Compass className="w-4 h-4" strokeWidth={1.75} />
                      {place.subtitle}
                    </p>
                    <h3
                      className="text-2xl md:text-3xl font-bold tracking-wide text-[#FFFFFF] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                      style={{ color: '#FFFFFF' }}
                    >
                      {place.title}
                    </h3>
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
