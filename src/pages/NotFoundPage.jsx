import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 flex items-center justify-center bg-cream px-6">
      <div className="text-center max-w-lg">
        <p className="text-xs uppercase tracking-[0.2em] text-terracotta font-bold">404</p>
        <h1 className="font-heading text-4xl font-bold text-forest mt-2">Trail not found</h1>
        <p className="text-earth mt-3 leading-relaxed">
          That path is not on the official map. Return to the plateau or pick a district from Destinations.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="px-5 py-2.5 rounded-full bg-terracotta text-white text-sm font-bold">
            Home
          </Link>
          <Link to="/destinations" className="px-5 py-2.5 rounded-full border border-forest text-forest text-sm font-bold">
            All districts
          </Link>
        </div>
      </div>
    </main>
  );
}
