import { motion } from 'framer-motion';
import { useRole } from '../../context/RoleContext';

export default function HeroSection() {
  const { needsOnboarding } = useRole();

  const scrollToMap = () => {
    document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden" id="hero">
      <video
        className={`absolute inset-0 w-full h-full object-cover transition duration-700 ${
          needsOnboarding ? 'blur-sm scale-105' : ''
        }`}
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-bg.png"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition ${
          needsOnboarding ? 'bg-black/50' : ''
        }`}
      />

      <div
        className={`relative z-10 h-full max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center pt-16 transition duration-700 ${
          needsOnboarding ? 'blur-sm opacity-40 pointer-events-none' : ''
        }`}
      >
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-[#FFFFFF] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
          style={{ color: '#FFFFFF' }}
        >
          Visit Jharkhand
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-[#FFF9E6] mt-3 font-light tracking-wide max-w-xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
          style={{ color: '#FFF9E6' }}
        >
          Nature Unexplored. Culture Undivided.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <button
            onClick={scrollToMap}
            className="px-7 py-3.5 rounded-full bg-[#C65D3A] hover:bg-[#164A32] text-white font-semibold text-sm tracking-wide transition-all"
          >
            Explore Jharkhand ↓
          </button>
        </motion.div>
      </div>
    </section>
  );
}
