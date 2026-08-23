import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { ecoCatalog } from '../data/content';
import { usePersona } from '../context/PersonaContext';
import SafeImage from '../components/ui/SafeImage';
import SectionHeader from '../components/ui/SectionHeader';

const FILTERS = [
  { id: 'all', label: 'All trails' },
  { id: 'waterfalls', label: 'Waterfalls' },
  { id: 'wildlife', label: 'Wildlife' },
  { id: 'hills', label: 'Hill treks' },
];

export default function EcoTourismPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('category') || 'all';
  const [filter, setFilter] = useState(initial);
  const [q, setQ] = useState('');
  const { personaId } = usePersona();

  const items = useMemo(() => {
    return ecoCatalog.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (q && !JSON.stringify(item).toLowerCase().includes(q.toLowerCase())) return false;
      if (personaId === 'waterfall' && item.category !== 'waterfalls' && filter === 'all' && !q) {
        return true;
      }
      return true;
    });
  }, [filter, q, personaId]);

  const setCat = (id) => {
    setFilter(id);
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('category');
    else next.set('category', id);
    setParams(next);
  };

  return (
    <main className="pt-28 pb-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="Eco-tourism"
          title="Waterfalls, wildlife & hill treks"
          description="Filter the plateau’s carbon-aware trails. Hire local guides inside reserves and stay behind marked rails at monsoon falls."
        />
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setCat(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                  filter === f.id ? 'bg-forest text-white' : 'bg-white border border-sand-border text-forest'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search trails…"
            className="px-4 py-2.5 rounded-full border border-sand-border bg-white text-sm w-full sm:w-64"
          />
        </div>

        {items.length === 0 ? (
          <p className="text-earth py-16 text-center">No trails match that filter. Try another category.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <Link
                key={item.id}
                to={`/destinations/${item.slug}`}
                className="bg-white rounded-2xl overflow-hidden border border-sand-border group"
              >
                <div className="h-48 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    fallbackLabel={item.title}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-terracotta mb-1">
                    <span>{item.category}</span>
                    <span>{item.season}</span>
                  </div>
                  <h3 className="font-heading font-bold text-forest text-lg">{item.title}</h3>
                  <p className="text-xs text-earth flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" /> {item.district}
                  </p>
                  <p className="text-sm text-charcoal mt-2 leading-relaxed line-clamp-3">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
