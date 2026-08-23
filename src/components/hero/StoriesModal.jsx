import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { artisanStories } from '../../data/content';
import { useUi } from '../../context/UiContext';
import SafeImage from '../ui/SafeImage';

export default function StoriesModal() {
  const { storiesOpen, closeStories } = useUi();

  return (
    <Dialog.Root open={storiesOpen} onOpenChange={(o) => !o && closeStories()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80]" />
        <Dialog.Content className="fixed z-[90] inset-x-4 top-[8vh] mx-auto max-w-4xl max-h-[84vh] overflow-y-auto rounded-3xl bg-cream p-6 sm:p-8 shadow-2xl">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <Dialog.Title className="font-heading text-2xl font-bold text-forest">
                Artisan Lineages
              </Dialog.Title>
              <Dialog.Description className="text-sm text-earth mt-1">
                Voices of the soil — painters, metalcrafters, and forest guides keeping living traditions.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button className="w-9 h-9 rounded-full bg-forest/10 hover:bg-terracotta hover:text-white flex items-center justify-center" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {artisanStories.map((story) => (
              <article key={story.id} className="bg-white rounded-2xl overflow-hidden border border-sand-border">
                <SafeImage
                  src={story.image}
                  alt={story.name}
                  className="h-40 w-full object-cover"
                  fallbackLabel={story.name}
                />
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-widest text-gold font-bold">{story.role}</p>
                  <h3 className="font-heading font-bold text-forest mt-1">{story.name}</h3>
                  <p className="text-xs text-earth mb-2">{story.location}</p>
                  <p className="text-sm leading-relaxed text-charcoal italic">“{story.quote}”</p>
                </div>
              </article>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
