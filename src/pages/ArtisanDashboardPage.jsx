import { useMemo, useState } from 'react';
import { Home, Palette, Sparkles, Store } from 'lucide-react';
import { useUi } from '../context/UiContext';
import SafeImage from '../components/ui/SafeImage';

const SEED_LISTINGS = [
  {
    id: 'sohrai-1',
    type: 'Sohrai art',
    title: 'Harvest Wall Mural Panel',
    district: 'Hazaribagh',
    price: '₹4,800',
    image: '/images/SOHRAI PAINTING.jpeg',
  },
  {
    id: 'dokra-1',
    type: 'Dokra crafts',
    title: 'Lost-Wax Elephant Figurine',
    district: 'East Singhbhum',
    price: '₹2,250',
    image: '/images/dokra-craft.png',
  },
  {
    id: 'stay-1',
    type: 'Homestay',
    title: 'Netarhat Forest Homestay',
    district: 'Latehar',
    price: '₹1,900 / night',
    image: '/images/NETARHAT.jpg',
  },
];

const LISTING_TYPES = ['Sohrai art', 'Dokra crafts', 'Homestay'];

export default function ArtisanDashboardPage() {
  const { openBooking } = useUi();
  const [listings, setListings] = useState(SEED_LISTINGS);
  const [form, setForm] = useState({
    type: 'Sohrai art',
    title: '',
    district: '',
    price: '',
  });
  const [workshop, setWorkshop] = useState({
    name: '',
    craft: 'Sohrai painting',
    date: '',
  });
  const [workshopNote, setWorkshopNote] = useState('');

  const counts = useMemo(
    () => ({
      art: listings.filter((item) => item.type === 'Sohrai art').length,
      dokra: listings.filter((item) => item.type === 'Dokra crafts').length,
      stay: listings.filter((item) => item.type === 'Homestay').length,
    }),
    [listings],
  );

  const onChange = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }));

  const addListing = (e) => {
    e.preventDefault();
    setListings((current) => [
      {
        id: `${form.type}-${Date.now()}`,
        type: form.type,
        title: form.title,
        district: form.district,
        price: form.price,
        image:
          form.type === 'Dokra crafts'
            ? '/images/dokra-craft.png'
            : form.type === 'Homestay'
              ? '/images/NETARHAT.jpg'
              : '/images/SOHRAI PAINTING.jpeg',
      },
      ...current,
    ]);
    setForm({ type: form.type, title: '', district: '', price: '' });
  };

  const registerWorkshop = (e) => {
    e.preventDefault();
    setWorkshopNote(`Registered ${workshop.name} for ${workshop.craft}${workshop.date ? ` on ${workshop.date}` : ''}.`);
    setWorkshop({ name: '', craft: 'Sohrai painting', date: '' });
  };

  return (
    <main className="pt-24 pb-20 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">Artisan marketplace</p>
        <h1 className="font-heading text-4xl lg:text-5xl font-bold text-[#164A32] mt-2">Artisan Dashboard</h1>
        <p className="text-lg text-[#1A2421] mt-3 max-w-2xl">
          List Sohrai art, Dokra crafts, and village homestays, then register travellers for living-craft workshops.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {[
            { label: 'Sohrai listings', value: counts.art, icon: Palette },
            { label: 'Dokra listings', value: counts.dokra, icon: Sparkles },
            { label: 'Homestays', value: counts.stay, icon: Home },
          ].map((card) => (
            <div key={card.label} className="bg-white rounded-2xl border border-sand-border p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-full bg-[#164A32] text-white flex items-center justify-center">
                <card.icon className="w-5 h-5" />
              </span>
              <div>
                <p className="text-2xl font-heading font-bold text-[#164A32]">{card.value}</p>
                <p className="text-sm text-[#795548]">{card.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mt-10">
          <section className="lg:col-span-5 bg-white rounded-2xl border border-sand-border p-6">
            <h2 className="font-heading text-xl font-bold text-[#164A32] flex items-center gap-2">
              <Store className="w-5 h-5" /> Add a listing
            </h2>
            <form onSubmit={addListing} className="mt-4 space-y-3">
              <select
                name="type"
                value={form.type}
                onChange={onChange}
                className="w-full px-4 py-3 rounded-xl border border-sand-border bg-cream"
              >
                {LISTING_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              <input
                required
                name="title"
                value={form.title}
                onChange={onChange}
                placeholder="Listing title"
                className="w-full px-4 py-3 rounded-xl border border-sand-border"
              />
              <input
                required
                name="district"
                value={form.district}
                onChange={onChange}
                placeholder="District or village"
                className="w-full px-4 py-3 rounded-xl border border-sand-border"
              />
              <input
                required
                name="price"
                value={form.price}
                onChange={onChange}
                placeholder="Price (e.g. ₹2,500)"
                className="w-full px-4 py-3 rounded-xl border border-sand-border"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#C65D3A] hover:bg-[#164A32] text-white font-semibold text-sm transition"
              >
                Publish listing
              </button>
            </form>

            <form onSubmit={registerWorkshop} className="mt-8 pt-6 border-t border-sand-border space-y-3">
              <h3 className="font-heading font-bold text-[#164A32]">Register for a workshop</h3>
              <input
                required
                name="name"
                value={workshop.name}
                onChange={(e) => setWorkshop((current) => ({ ...current, name: e.target.value }))}
                placeholder="Participant name"
                className="w-full px-4 py-3 rounded-xl border border-sand-border"
              />
              <select
                value={workshop.craft}
                onChange={(e) => setWorkshop((current) => ({ ...current, craft: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-sand-border bg-cream"
              >
                <option>Sohrai painting</option>
                <option>Dokra metalcraft</option>
                <option>Homestay hosting</option>
              </select>
              <input
                type="date"
                value={workshop.date}
                onChange={(e) => setWorkshop((current) => ({ ...current, date: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl border border-sand-border"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full border border-[#164A32] text-[#164A32] font-semibold text-sm hover:bg-[#164A32] hover:text-white transition"
              >
                Register workshop
              </button>
              {workshopNote && <p className="text-sm text-moss">{workshopNote}</p>}
              <button
                type="button"
                onClick={() => openBooking({ type: 'workshop', experience: 'Artisan workshop' })}
                className="w-full text-sm font-semibold text-[#C65D3A]"
              >
                Or book via visitor desk
              </button>
            </form>
          </section>

          <section className="lg:col-span-7">
            <h2 className="font-heading text-xl font-bold text-[#164A32] mb-4">Your marketplace</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {listings.map((item) => (
                <article key={item.id} className="bg-white rounded-2xl border border-sand-border overflow-hidden">
                  <SafeImage src={item.image} alt={item.title} className="h-36 w-full object-cover" fallbackLabel={item.title} />
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#C65D3A]">{item.type}</p>
                    <h3 className="font-heading font-bold text-[#164A32] mt-1">{item.title}</h3>
                    <p className="text-sm text-[#795548]">{item.district}</p>
                    <p className="text-sm font-semibold text-[#164A32] mt-2">{item.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
