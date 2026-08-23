import { Compass } from 'lucide-react';

export default function ChatbotButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative group">
        <span className="absolute inset-0 rounded-full bg-terracotta animate-ping opacity-25 pointer-events-none" />
        <span className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#1A2421] text-white text-xs font-semibold px-3 py-1.5 opacity-0 group-hover:opacity-100 transition">
          Plan Your Trip
        </span>
        <a
          href="/trip-planner.html"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Plan Your Trip"
          className="relative flex items-center gap-2 h-14 px-5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white shadow-lg transition-transform hover:scale-105"
        >
          <Compass className="w-6 h-6" />
          <span className="font-heading font-bold text-sm hidden sm:inline">Plan Your Trip</span>
        </a>
      </div>
    </div>
  );
}
