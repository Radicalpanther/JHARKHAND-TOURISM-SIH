import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { DIVISIONS } from '../../lib/slugs';
import SafeImage from '../ui/SafeImage';

export default function MegaMenu({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.18 }}
      className="fixed top-[72px] left-0 w-full bg-cream/97 backdrop-blur-xl shadow-xl border-b border-sand-border z-40"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-sand-border">
          <span className="text-sm uppercase font-bold tracking-[0.2em] text-terracotta">
            Explore by Administrative Division
          </span>
          <span className="text-sm text-earth font-medium">5 Divisions · 24 Districts</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {DIVISIONS.map((division) => (
            <div key={division.id}>
              <div className="h-24 rounded-lg overflow-hidden mb-3 relative">
                <SafeImage
                  src={division.image}
                  alt={division.name}
                  className="w-full h-full object-cover"
                  fallbackLabel={division.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 text-xs text-[#FFF9E6] font-semibold drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" style={{ color: '#FFF9E6' }}>
                  <Compass className="w-3.5 h-3.5 text-[#D99B26]" strokeWidth={1.75} />
                  <span>{division.highlight}</span>
                </div>
              </div>
              <h4 className="font-heading font-bold text-base text-[#164A32] mb-2">{division.name}</h4>
              <ul className="space-y-1.5 text-sm text-[#1A2421]/80">
                {division.districts.map((name, i) => (
                  <li key={name}>
                    <Link
                      to={`/destinations/${division.slugs[i]}`}
                      onClick={onClose}
                      className="hover:text-terracotta hover:underline underline-offset-2"
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-sand-border">
          <Link
            to="/destinations"
            onClick={onClose}
            className="text-base font-semibold text-[#164A32] hover:text-terracotta"
          >
            View all 24 district guides →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
