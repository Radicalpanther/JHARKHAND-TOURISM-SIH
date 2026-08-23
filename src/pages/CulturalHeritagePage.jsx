import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { culturalCatalog } from '../data/content';
import SafeImage from '../components/ui/SafeImage';
import SectionHeader from '../components/ui/SectionHeader';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'art', label: 'Art' },
  { id: 'dance', label: 'Dance' },
  { id: 'food', label: 'Food' },
  { id: 'festival', label: 'Festivals' },
  { id: 'temple', label: 'Temples' },
  { id: 'museum', label: 'Museums' },
];

export default function CulturalHeritagePage() {
  const [params, setParams] = useSearchParams();
  const [tab, setTab] = useState(params.get('category') || 'all');

  const items = useMemo(
    () => culturalCatalog.filter((item) => tab === 'all' || item.category === tab),
    [tab],
  );

  const setCat = (id) => {
    setTab(id);
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setParams(next);
  };

  return (
    <main className="pt-28 pb-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Cultural heritage"
          title="Living traditions of Jharkhand"
          description="Sohrai and Khovar murals, Chhau and Paika, Dhuska and Rugra, Jyotirlinga and terracotta villages."
        />
        <div className="flex flex-wrap gap-2 mb-10">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setCat(t.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                tab === t.id ? 'bg-terracotta text-white' : 'bg-white border border-sand-border text-forest'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/destinations/${item.slug}`}
              className="bg-white rounded-2xl overflow-hidden border border-sand-border group"
            >
              <div className="h-52 overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  fallbackLabel={item.title}
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-wider font-bold text-gold">{item.category}</p>
                <h3 className="font-display text-xl font-semibold text-forest mt-1">{item.title}</h3>
                <p className="text-xs text-earth mt-1">{item.district}</p>
                <p className="text-sm text-charcoal mt-2 leading-relaxed line-clamp-3">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
