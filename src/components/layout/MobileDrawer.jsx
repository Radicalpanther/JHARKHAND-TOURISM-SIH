import { Link, useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import { DIVISIONS } from '../../lib/slugs';
import { useRole } from '../../context/RoleContext';

export default function MobileDrawer({ open, onOpenChange, onPledge }) {
  const [divOpen, setDivOpen] = useState(false);
  const { role, setRole } = useRole();
  const navigate = useNavigate();

  const close = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-forest-dark/50 backdrop-blur-sm z-[60] lg:hidden" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[70] w-[min(100%,380px)] bg-cream shadow-2xl lg:hidden overflow-y-auto">
          <div className="flex items-center justify-between p-5 border-b border-sand-border">
            <Dialog.Title className="font-heading font-bold text-forest">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <button className="p-2 rounded-full hover:bg-sand-border" aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>
          <nav className="p-5 flex flex-col gap-1 text-base font-medium text-charcoal">
            <button
              className="flex items-center justify-between py-3 border-b border-sand-border"
              onClick={() => setDivOpen((v) => !v)}
            >
              Destinations
              <ChevronDown className={`w-4 h-4 transition ${divOpen ? 'rotate-180' : ''}`} />
            </button>
            {divOpen && (
              <div className="pl-2 pb-3 space-y-4">
                {DIVISIONS.map((d) => (
                  <div key={d.id}>
                    <p className="text-xs font-bold uppercase tracking-wider text-terracotta mb-1">
                      {d.name}
                    </p>
                    {d.districts.map((name, i) => (
                      <Link
                        key={name}
                        to={`/destinations/${d.slugs[i]}`}
                        onClick={close}
                        className="block py-1 text-sm text-earth hover:text-terracotta"
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
            <Link to="/eco-tourism" onClick={close} className="py-3 border-b border-sand-border">
              Eco-Tourism
            </Link>
            <Link to="/cultural-heritage" onClick={close} className="py-3 border-b border-sand-border">
              Cultural Heritage
            </Link>
            <Link to="/#highlights" onClick={close} className="py-3 border-b border-sand-border">
              Seasonal Highlights
            </Link>
            <a href="/#tips" onClick={close} className="py-3 border-b border-sand-border">
              Travel Advisory
            </a>
            {role && (
              <button
                type="button"
                onClick={() => {
                  const next = role === 'artisan' ? 'visitor' : 'artisan';
                  setRole(next);
                  close();
                  navigate(next === 'artisan' ? '/artisan-dashboard' : '/');
                }}
                className="py-3 border-b border-sand-border text-left"
              >
                Switch to {role === 'artisan' ? 'Visitor View' : 'Artisan View'}
              </button>
            )}
            <button
              onClick={() => {
                close();
                onPledge();
              }}
              className="mt-6 w-full py-3.5 rounded-full bg-terracotta text-white font-bold text-sm uppercase tracking-wider hover:bg-forest"
            >
              Take the Eco-Pledge
            </button>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
