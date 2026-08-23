import { Link } from 'react-router-dom';
import { DIVISIONS } from '../lib/slugs';
import districts from '../data/districts.json';
import SafeImage from '../components/ui/SafeImage';
import SectionHeader from '../components/ui/SectionHeader';

export default function DestinationsIndex() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeader
          eyebrow="24 districts"
          title="Destinations of Jharkhand"
          description="Five administrative divisions — from Palamu tiger country to Santhal Pargana pilgrimage towns."
        />
        {DIVISIONS.map((div) => (
          <section key={div.id} className="mb-14">
            <h3 className="font-heading text-2xl font-bold text-forest mb-1">{div.name}</h3>
            <p className="text-sm text-earth mb-5">{div.highlight}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {div.slugs.map((slug) => {
                const d = districts.find((x) => x.slug === slug);
                if (!d) return null;
                return (
                  <Link
                    key={slug}
                    to={`/destinations/${slug}`}
                    className="bg-white rounded-2xl overflow-hidden border border-sand-border group"
                  >
                    <div className="h-40 overflow-hidden">
                      <SafeImage
                        src={d.images[0]}
                        alt={d.district}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackLabel={d.district}
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-heading font-bold text-forest">{d.district}</h4>
                      <p className="text-xs text-charcoal mt-1 line-clamp-2">{d.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
