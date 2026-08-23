import { useRef, useState } from 'react';
import { Award, Check, Download, Leaf } from 'lucide-react';
import { pledgeTenets } from '../../data/content';
import { submitPledge } from '../../lib/api';


export default function PledgeForm({ compact = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [checked, setChecked] = useState(['trace', 'artisans', 'sarna']);
  const [pass, setPass] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const passRef = useRef(null);

  const toggle = (id) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (checked.length < 3) {
      setError('Please uphold all three tenets to issue an Eco-Pass.');
      return;
    }
    setBusy(true);
    const localPass = {
      id: `eco-${Date.now()}`,
      name: name.trim(),
      email,
      tenets: checked,
      issuedAt: new Date().toISOString(),
    };
    const remote = await submitPledge({ name, email, tenets: checked });
    setPass(remote?.pass || localPass);
    setBusy(false);
  };

  const download = async () => {
    if (!passRef.current) {
      window.print();
      return;
    }
    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(passRef.current, { backgroundColor: '#F7F1E3', scale: 2 });
      const link = document.createElement('a');
      link.download = `${pass.id}-eco-pass.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch {
      window.print();
    }
  };

  if (pass) {
    const issued = new Date(pass.issuedAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return (
      <div>
        <div
          ref={passRef}
          className="rounded-3xl overflow-hidden border border-gold/40 bg-cream shadow-lg"
        >
          <div className="bg-forest text-white p-8 text-center">
            <Award className="w-12 h-12 text-gold mx-auto mb-3" />
            <p className="text-[10px] uppercase tracking-[0.28em] text-gold font-bold">
              Government of Jharkhand Tourism Initiative
            </p>
            <h3 className="font-heading text-2xl font-bold mt-1">Digital Eco-Pass</h3>
          </div>
          <div className="p-8 text-center">
            <p className="text-sm text-earth">This certifies that</p>
            <p className="font-display text-3xl text-forest font-semibold mt-1">{pass.name}</p>
            <p className="text-sm text-charcoal mt-4 leading-relaxed">
              has pledged to Leave No Trace, Support Local Artisans, and Respect Sarna Rituals while
              travelling the forests and villages of Jharkhand.
            </p>
            <p className="mt-6 text-xs text-earth">
              Pass {pass.id} · Issued {issued}
            </p>
          </div>
        </div>
        <button
          onClick={download}
          className="mt-4 w-full py-3 rounded-full bg-terracotta text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-forest"
        >
          <Download className="w-4 h-4" /> Download / Print Eco-Pass
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-forest/10 flex items-center justify-center">
          <Leaf className="w-5 h-5 text-forest" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-forest text-xl">Take the Eco-Pledge</h3>
          <p className="text-xs text-earth">Issue your shareable Digital Eco-Pass.</p>
        </div>
      </div>

      <label className="block text-sm">
        <span className="font-semibold text-forest">Your name</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full px-4 py-3 rounded-xl border border-sand-border bg-white outline-none focus:border-terracotta"
          placeholder="As it should appear on the pass"
        />
      </label>
      <label className="block text-sm">
        <span className="font-semibold text-forest">Email (optional)</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full px-4 py-3 rounded-xl border border-sand-border bg-white outline-none focus:border-terracotta"
          placeholder="you@email.com"
        />
      </label>

      <div className={`space-y-3 ${compact ? '' : ''}`}>
        {pledgeTenets.map((tenet) => (
          <label
            key={tenet.id}
            className="flex gap-3 p-3 rounded-xl bg-white border border-sand-border cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checked.includes(tenet.id)}
              onChange={() => toggle(tenet.id)}
              className="mt-1 accent-terracotta"
            />
            <span>
              <span className="font-bold text-sm text-forest block">{tenet.title}</span>
              <span className="text-xs text-earth leading-relaxed">{tenet.text}</span>
            </span>
          </label>
        ))}
      </div>

      {error && <p className="text-sm text-terracotta">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="w-full py-3.5 rounded-full bg-terracotta hover:bg-forest text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <Check className="w-4 h-4" />
        {busy ? 'Issuing…' : 'Issue my Eco-Pass'}
      </button>
    </form>
  );
}
