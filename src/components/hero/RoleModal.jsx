import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Check, Compass, Palette } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

const OPTIONS = [
  {
    id: 'visitor',
    title: 'Visitor View',
    description: 'Explores tourism, eco-trails, map guides, and cultural spots.',
    icon: Compass,
    path: '/',
  },
  {
    id: 'artisan',
    title: 'Artisan View',
    description: 'Dedicated marketplace dashboard for local craftspeople to list Sohrai art, Dokra crafts, homestays, and register for workshops.',
    icon: Palette,
    path: '/artisan-dashboard',
  },
];

export default function RoleModal() {
  const { needsOnboarding, setRole } = useRole();
  const navigate = useNavigate();
  const [selected, setSelected] = useState('visitor');

  const continueWith = (id) => {
    const option = OPTIONS.find((item) => item.id === id) || OPTIONS[0];
    setRole(option.id);
    navigate(option.path);
  };

  return (
    <Dialog.Root open={needsOnboarding} onOpenChange={() => {}}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-md z-[80]" />
        <Dialog.Content
          className="fixed z-[90] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,560px)] rounded-3xl bg-cream shadow-2xl border border-sand-border p-6 sm:p-8"
          onPointerDownOutside={(event) => event.preventDefault()}
          onEscapeKeyDown={(event) => event.preventDefault()}
        >
          <Dialog.Title className="font-heading text-3xl font-bold text-[#164A32] text-center">
            Welcome to Johar Jharkhand
          </Dialog.Title>
          <Dialog.Description className="text-center text-[#1A2421] mt-2 mb-6">
            Select your experience path to continue:
          </Dialog.Description>

          <div className="grid sm:grid-cols-2 gap-4">
            {OPTIONS.map((option) => {
              const Icon = option.icon;
              const active = selected === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelected(option.id)}
                  className={`text-left rounded-2xl border p-4 transition ${
                    active
                      ? 'border-[#C65D3A] bg-white shadow-md ring-2 ring-[#C65D3A]/20'
                      : 'border-sand-border bg-white/70 hover:border-[#164A32]'
                  }`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        active ? 'bg-[#C65D3A] text-white' : 'bg-[#164A32]/10 text-[#164A32]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span
                      className={`w-5 h-5 rounded-sm border flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#C65D3A] border-[#C65D3A] text-white' : 'border-stone-300 bg-white'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                  </span>
                  <span className="block font-heading font-bold text-[#164A32] mt-3">{option.title}</span>
                  <span className="block text-sm text-[#795548] mt-1 leading-relaxed">{option.description}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => continueWith(selected)}
            className="mt-6 w-full py-3.5 rounded-full bg-[#C65D3A] hover:bg-[#164A32] text-white font-semibold text-sm tracking-wide transition-all"
          >
            Continue
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
