import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu } from 'lucide-react';
import MegaMenu from './MegaMenu';
import MobileDrawer from './MobileDrawer';
import { useUi } from '../../context/UiContext';
import { useRole } from '../../context/RoleContext';

const links = [
  { to: '/eco-tourism', label: 'Eco-Tourism' },
  { to: '/cultural-heritage', label: 'Cultural Heritage' },
  { to: '/#highlights', label: 'Seasonal Highlights', hash: true },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { openPledge } = useUi();
  const { role, setRole } = useRole();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const overHero = pathname === '/' && !scrolled && !megaOpen && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const linkTone = overHero
    ? 'text-white hover:text-[#F7F1E3] drop-shadow-sm'
    : 'text-[#1A2421]/80 hover:text-terracotta';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        overHero
          ? 'bg-transparent border-transparent shadow-none py-5'
          : 'backdrop-blur-md bg-[#F7F1E3]/90 border-b border-stone-200/80 py-3.5 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link to="/" className="min-w-0">
          <span
            className={`font-heading font-bold text-xl sm:text-2xl tracking-tight block leading-none ${
              overHero ? 'text-white drop-shadow-sm' : 'text-[#164A32]'
            }`}
          >
            Johar Jharkhand
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className={`text-sm font-medium flex items-center gap-1 py-2 ${linkTone}`}>
              Destinations
              <ChevronDown className={`w-3.5 h-3.5 transition ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
          {links.map((link) =>
            link.hash ? (
              <a key={link.label} href={link.to} className={`text-sm font-medium ${linkTone}`}>
                {link.label}
              </a>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium ${linkTone} ${isActive ? 'underline underline-offset-8 decoration-terracotta' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
          <a href="/#tips" className={`text-sm font-medium ${linkTone}`}>
            Travel Advisory
          </a>
          {role && (
            <button
              type="button"
              onClick={() => {
                const next = role === 'artisan' ? 'visitor' : 'artisan';
                setRole(next);
                navigate(next === 'artisan' ? '/artisan-dashboard' : '/');
              }}
              className={`text-sm font-medium px-3 py-1.5 rounded-full border transition ${
                overHero
                  ? 'border-white/40 text-white hover:bg-white/10'
                  : 'border-sand-border text-[#164A32] hover:border-terracotta hover:text-terracotta'
              }`}
            >
              {role === 'artisan' ? 'Visitor View' : 'Artisan View'}
            </button>
          )}
          <button
            onClick={openPledge}
            className="px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider bg-terracotta text-white hover:bg-forest transition"
          >
            Take the Eco-Pledge
          </button>
        </nav>

        <button
          className="lg:hidden p-2"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className={`w-6 h-6 ${overHero ? 'text-white' : 'text-[#164A32]'}`} />
        </button>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <div onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
            <MegaMenu onClose={() => setMegaOpen(false)} />
          </div>
        )}
      </AnimatePresence>

      <MobileDrawer open={mobileOpen} onOpenChange={setMobileOpen} onPledge={openPledge} />
    </header>
  );
}
