import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Palette, Sparkles, TreePine } from 'lucide-react';
import { crafts } from '../../data/content';
import { useUi } from '../../context/UiContext';
import SafeImage from '../ui/SafeImage';
import SectionHeader from '../ui/SectionHeader';

const CRAFT_ICONS = {
  'sohrai-khovar': Palette,
  'paitkar-dokra': Sparkles,
  'mandar-bamboo': TreePine,
};

export default function CraftsSection() {
  const { openBooking } = useUi();

  return (
    <section className="py-24 bg-white" id="crafts">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Living heritage"
          title="Sacred Crafts of the Plateau"
          description="GI-tagged murals, 4,000-year metal lineages, and the Mandar drum that keeps festival time."
        />
        <div className="grid md:grid-cols-3 gap-7">
          {crafts.map((craft, i) => {
            const Icon = CRAFT_ICONS[craft.id] || Palette;
            return (
              <motion.article
                key={craft.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl overflow-hidden border border-sand-border bg-cream group flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <SafeImage
                    src={craft.image}
                    alt={craft.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    fallbackLabel={craft.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#D99B26] text-white text-[10px] font-extrabold uppercase tracking-wider drop-shadow-sm">
                    GI-Tag
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#C65D3A] font-bold flex items-center gap-1.5">
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                    {craft.category}
                  </p>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-[#164A32] mt-1 leading-snug">
                    {craft.title}
                  </h3>
                  <p className="text-sm text-[#795548] mt-1 mb-3 leading-snug">{craft.location}</p>
                  <p className="text-sm text-[#1A2421] leading-snug line-clamp-3">{craft.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {craft.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-white border border-sand-border text-[#1A2421]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <Link
                      to={craft.href}
                      className="text-sm font-bold text-[#164A32] hover:text-[#C65D3A] inline-flex items-center gap-1"
                    >
                      Lineage story <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() =>
                        openBooking({ type: 'workshop', district: craft.districtSlug, experience: craft.title })
                      }
                      className="w-full mt-3 py-2.5 px-4 rounded-xl bg-[#C65D3A] hover:bg-[#164A32] text-white text-sm font-semibold shadow-sm transition-all duration-300"
                    >
                      Book Artisan Workshop
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
