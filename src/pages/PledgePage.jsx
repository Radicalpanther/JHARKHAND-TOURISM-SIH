import PledgeForm from '../components/pledge/PledgeForm';
import { pledgeTenets } from '../data/content';

export default function PledgePage() {
  return (
    <main className="pt-28 pb-20 min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-terracotta font-bold">Travel brochure</p>
          <h1 className="font-heading text-4xl font-bold text-forest mt-2">The Jharkhand Eco-Pledge</h1>
          <p className="text-earth leading-relaxed mt-4">
            Issue a Digital Eco-Pass before you walk Sal forests, waterfall decks, or village murals. The
            pass is your public promise to the communities who host you.
          </p>
          <ul className="mt-8 space-y-4">
            {pledgeTenets.map((t) => (
              <li key={t.id} className="bg-white rounded-2xl border border-sand-border p-4">
                <h3 className="font-heading font-bold text-forest">{t.title}</h3>
                <p className="text-sm text-charcoal mt-1 leading-relaxed">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-3xl border border-sand-border p-6 sm:p-8 shadow-sm">
          <PledgeForm />
        </div>
      </div>
    </main>
  );
}
