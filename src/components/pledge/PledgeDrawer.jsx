import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useUi } from '../../context/UiContext';
import PledgeForm from './PledgeForm';

export default function PledgeDrawer() {
  const { pledgeOpen, closePledge } = useUi();

  return (
    <Dialog.Root open={pledgeOpen} onOpenChange={(o) => !o && closePledge()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[80]" />
        <Dialog.Content className="fixed z-[90] top-0 right-0 h-full w-full max-w-md bg-cream shadow-2xl overflow-y-auto p-6 sm:p-8">
          <div className="flex justify-end mb-2">
            <Dialog.Close asChild>
              <button
                className="w-9 h-9 rounded-full bg-forest/10 hover:bg-terracotta hover:text-white flex items-center justify-center"
                aria-label="Close pledge"
              >
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Eco-Pledge and travel brochure</Dialog.Title>
          <PledgeForm compact />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
