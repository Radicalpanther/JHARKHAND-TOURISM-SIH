import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { DIVISIONS } from '../../lib/slugs';
import { useUi } from '../../context/UiContext';

export default function Footer() {
  const { openPledge } = useUi();

  return (
    <footer className="bg-forest-dark text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Divisions
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F7F1E3]/80 leading-snug">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <Link to="/destinations" className="hover:text-[#D99B26]">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Responsible Travel
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F7F1E3]/80 leading-snug">
              <li>
                <Link to="/eco-tourism" className="hover:text-[#D99B26]">
                  Eco trails & sanctuaries
                </Link>
              </li>
              <li>
                <Link to="/cultural-heritage" className="hover:text-[#D99B26]">
                  Living heritage & crafts
                </Link>
              </li>
              <li>
                <button onClick={openPledge} className="hover:text-[#D99B26]">
                  Sarna protection code
                </button>
              </li>
              <li>
                <Link to="/pledge" className="hover:text-[#D99B26]">
                  Digital Eco-Pass
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Official Portals
            </h4>
            <ul className="space-y-3 text-sm text-[#F7F1E3]/80 leading-snug">
              <li>
                <a
                  href="https://tourism.jharkhand.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D99B26] inline-flex items-start gap-1.5"
                >
                  <ExternalLink className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                  <span>Department of Tourism, Govt. of Jharkhand</span>
                </a>
              </li>
              <li>
                <a
                  href="https://jtdcl.jharkhand.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D99B26] inline-flex items-start gap-1.5"
                >
                  <ExternalLink className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
                  <span>Jharkhand Tourism Development Corporation (JTDCL)</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Tourism Desk
            </h4>
            <ul className="space-y-3 text-sm text-[#F7F1E3]/80 leading-snug">
              <li className="flex gap-2">
                <MapPin className="w-4 h-4 text-[#D99B26] shrink-0" strokeWidth={1.75} />
                Department of Tourism, Ranchi, Jharkhand
              </li>
              <li className="flex gap-2">
                <Mail className="w-4 h-4 text-[#D99B26] shrink-0" strokeWidth={1.75} />
                johar@jharkhandtourism.example
              </li>
              <li className="flex gap-2">
                <Phone className="w-4 h-4 text-[#D99B26] shrink-0" strokeWidth={1.75} />
                1800-123-4455 (helpline)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
