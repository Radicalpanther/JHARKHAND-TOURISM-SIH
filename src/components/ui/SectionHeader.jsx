export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) {
  const wrap = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`mb-12 max-w-3xl ${wrap}`}>
      {eyebrow && (
        <span
          className={`text-xs font-bold uppercase tracking-[0.22em] block mb-2 ${
            light ? 'text-gold' : 'text-terracotta'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-heading text-4xl lg:text-5xl font-bold tracking-tight ${
          light ? 'text-[#FFFFFF]' : 'text-[#164A32]'
        }`}
        style={light ? { color: '#FFFFFF' } : undefined}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-lg leading-relaxed ${light ? 'text-[#FFF9E6]' : 'text-[#1A2421]'}`}
          style={light ? { color: '#FFF9E6' } : undefined}
        >
          {description}
        </p>
      )}
    </div>
  );
}
