import { Link, Navigate, useParams } from 'react-router-dom';
import { Leaf, Landmark, MapPin } from 'lucide-react';
import districts from '../data/districts.json';
import { DIVISIONS } from '../lib/slugs';
import { useUi } from '../context/UiContext';
import SafeImage from '../components/ui/SafeImage';
import { spotName } from '../lib/spots';

export default function DistrictPage() {
  const { district: slug } = useParams();
  const { openBooking, openPledge } = useUi();
  const d = districts.find((x) => x.slug === slug);
  if (!d) return <Navigate to="/404" replace />;

  const division = DIVISIONS.find((div) => div.slugs.includes(d.slug));
  const nearby = (division?.slugs || [])
    .filter((s) => s !== d.slug)
    .slice(0, 3)
    .map((s) => districts.find((x) => x.slug === s))
    .filter(Boolean);

  return (
    <main className="pt-20 min-h-screen bg-cream">
      <div className="relative h-[46vh] min-h-[320px]">
        <SafeImage
          src={d.images[0]}
          alt={d.district}
          className="absolute inset-0 w-full h-full object-cover"
          fallbackLabel={d.district}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        <div className="absolute bottom-8 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-12 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-gold font-bold">{d.division} Division</p>
          <h1 className="font-heading text-4xl lg:text-5xl font-bold mt-1">{d.district}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <p className="text-lg text-charcoal leading-relaxed">{d.description}</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {d.images.slice(0, 3).map((src) => (
              <SafeImage
                key={src}
                src={src}
                alt={d.district}
                className="h-48 w-full object-cover rounded-2xl"
                fallbackLabel={d.district}
              />
            ))}
          </div>

          <section className="mt-10">
            <h2 className="font-heading text-2xl font-bold text-forest flex items-center gap-2">
              <Leaf className="w-5 h-5 text-moss" /> Eco spots
            </h2>
            <ul className="mt-3 space-y-2">
              {d.eco_spots.map((spot) => (
                <li key={spotName(spot)} className="px-4 py-3 rounded-xl bg-white border border-sand-border text-sm">
                  {spotName(spot)}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-2xl font-bold text-forest flex items-center gap-2">
              <Landmark className="w-5 h-5 text-terracotta" /> Cultural spots
            </h2>
            <ul className="mt-3 space-y-2">
              {d.cultural_spots.map((spot) => (
                <li key={spotName(spot)} className="px-4 py-3 rounded-xl bg-white border border-sand-border text-sm">
                  {spotName(spot)}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-sand-border p-6">
            <p className="text-xs uppercase tracking-widest text-terracotta font-bold">Plan this district</p>
            <h3 className="font-heading font-bold text-forest mt-1 mb-4">Stay with the community</h3>
            <button
              onClick={() => openBooking({ district: d.slug, type: 'homestay' })}
              className="w-full py-3 rounded-full bg-terracotta text-white font-bold text-sm uppercase tracking-wider hover:bg-forest mb-2"
            >
              Book a homestay
            </button>
            <button
              onClick={openPledge}
              className="w-full py-3 rounded-full border border-forest text-forest font-bold text-sm uppercase tracking-wider hover:bg-forest hover:text-white"
            >
              Take the Eco-Pledge
            </button>
          </div>

          {nearby.length > 0 && (
            <div className="bg-white rounded-2xl border border-sand-border p-6">
              <p className="text-xs uppercase tracking-widest text-earth font-bold mb-3">Nearby in {d.division}</p>
              <ul className="space-y-2">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link to={`/destinations/${n.slug}`} className="flex items-center gap-2 text-sm hover:text-terracotta">
                      <MapPin className="w-3.5 h-3.5" /> {n.district}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
