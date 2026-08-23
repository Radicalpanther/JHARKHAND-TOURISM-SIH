import { Mountain, Sparkles, TreePine } from 'lucide-react';
import { useUi } from '../../context/UiContext';
import { Link } from 'react-router-dom';

export default function CTASection() {
  const { openPledge } = useUi();

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="bg-forest-dark rounded-3xl p-10 md:p-16 text-white relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">
            <div>
              <span className="text-sm uppercase tracking-widest text-[#D99B26] font-bold mb-3 block">
                Community-owned travel
              </span>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4 text-[#FFFFFF]" style={{ color: '#FFFFFF' }}>
                Ready to walk Jharkhand with care?
              </h2>
              <p className="text-cream/75 leading-relaxed mb-6">
                Pledge to leave no trace, support indigenous artisans, and honour Sarna rituals. Your
                Digital Eco-Pass is the only ticket we ask for.
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#F7F1E3]/90">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#D99B26]" strokeWidth={1.75} /> 100% community-owned
                </span>
                <span className="flex items-center gap-1.5">
                  <TreePine className="w-4 h-4 text-[#D99B26]" strokeWidth={1.75} /> Carbon-aware trails
                </span>
                <span className="flex items-center gap-1.5">
                  <Mountain className="w-4 h-4 text-[#D99B26]" strokeWidth={1.75} /> Verified tribal guides
                </span>
              </div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-3">
              <button
                onClick={openPledge}
                className="px-8 py-4 rounded-full bg-terracotta hover:bg-moss text-white font-bold text-sm uppercase tracking-wider"
              >
                Take the Eco-Pledge
              </button>
              <Link to="/pledge" className="text-sm text-cream/70 hover:text-gold">
                Open the full Eco-Pass page →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
