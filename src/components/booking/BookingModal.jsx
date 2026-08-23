import { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { CheckCircle, X } from 'lucide-react';
import { useUi } from '../../context/UiContext';
import { submitBooking } from '../../lib/api';
import districts from '../../data/districts.json';

export default function BookingModal() {
  const { bookingOpen, closeBooking, bookingPreset } = useUi();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'workshop',
    district: '',
    date: '',
    notes: '',
  });

  useEffect(() => {
    if (bookingOpen) {
      setSubmitted(false);
      setForm((f) => ({
        ...f,
        type: bookingPreset.type || 'workshop',
        district: bookingPreset.district || '',
        notes: bookingPreset.experience || '',
      }));
    }
  }, [bookingOpen, bookingPreset]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    await submitBooking(form);
    setSubmitted(true);
  };

  return (
    <Dialog.Root open={bookingOpen} onOpenChange={(o) => !o && closeBooking()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]" />
        <Dialog.Content className="fixed z-[90] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,560px)] max-h-[90vh] overflow-y-auto rounded-3xl bg-cream shadow-2xl">
          <div className="bg-forest text-white p-6 relative">
            <Dialog.Title className="font-heading text-xl font-bold">Book a community experience</Dialog.Title>
            <Dialog.Description className="text-sm text-cream/75 mt-1">
              Workshops, homestays, and verified eco-guides.
            </Dialog.Description>
            <Dialog.Close asChild>
              <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-terracotta flex items-center justify-center" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </Dialog.Close>
          </div>
          <div className="p-6">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-moss mx-auto mb-3" />
                <p className="font-heading font-bold text-forest text-lg">Request received</p>
                <p className="text-sm text-earth mt-2">
                  A panchayat desk will confirm your {form.type} by email.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-3">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Full name"
                  className="w-full px-4 py-3 rounded-xl border border-sand-border"
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="Email"
                  className="w-full px-4 py-3 rounded-xl border border-sand-border"
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="Phone"
                  className="w-full px-4 py-3 rounded-xl border border-sand-border"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    name="type"
                    value={form.type}
                    onChange={onChange}
                    className="px-4 py-3 rounded-xl border border-sand-border bg-white"
                  >
                    <option value="workshop">Artisan workshop</option>
                    <option value="homestay">Tribal homestay</option>
                    <option value="guide">Eco-guide</option>
                  </select>
                  <select
                    name="district"
                    value={form.district}
                    onChange={onChange}
                    className="px-4 py-3 rounded-xl border border-sand-border bg-white"
                  >
                    <option value="">District</option>
                    {districts.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.district}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={onChange}
                  className="w-full px-4 py-3 rounded-xl border border-sand-border"
                />
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={onChange}
                  rows={3}
                  placeholder="Notes"
                  className="w-full px-4 py-3 rounded-xl border border-sand-border"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-terracotta text-white font-bold text-sm uppercase tracking-wider hover:bg-forest"
                >
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
