import { motion } from 'framer-motion';
import { impactMetrics } from '../../data/content';

export default function ImpactStats() {
  return (
    <section className="py-16 bg-forest text-white" id="impact">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impactMetrics.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative text-center lg:text-left"
            >
              {idx > 0 && <div className="hidden lg:block absolute -left-4 top-2 bottom-2 w-px bg-white/15" />}
              <span className="text-5xl lg:text-6xl font-heading font-extrabold text-[#D99B26] tracking-tight block mb-2">
                {item.number}
              </span>
              <h4 className="text-base font-bold uppercase tracking-wider mb-1 text-white">{item.label}</h4>
              <p className="text-sm text-[#F7F1E3]/80">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
