import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { curatedTips } from '../../data/content';
import SafeImage from '../ui/SafeImage';
import SectionHeader from '../ui/SectionHeader';

export default function CuratedTips() {
  return (
    <section className="py-24 bg-forest-dark" id="tips">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          light
          eyebrow="Local code of conduct"
          title="Seasonal Travel Advisory"
          description="Best visiting months, Sarna grove sanctity, and forest permit notices — so you travel with the plateau, not against it."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {curatedTips.map((tip, i) => (
            <motion.article
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden h-48 mb-4 relative">
                <SafeImage
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackLabel={tip.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {tip.tags.map((tag) => (
                  <span key={tag} className="text-xs uppercase tracking-wider font-bold text-[#D99B26]">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#FFFFFF]" style={{ color: '#FFFFFF' }}>
                  {tip.title}
                </h3>
              <p className="text-base text-[#FFF9E6] leading-relaxed mt-2" style={{ color: '#FFF9E6' }}>
                {tip.body}
              </p>
              <Link
                to={tip.href}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-terracotta hover:text-gold"
              >
                {tip.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
