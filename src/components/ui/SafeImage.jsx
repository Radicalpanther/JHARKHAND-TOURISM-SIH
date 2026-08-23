import { useState } from 'react';

export default function SafeImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  fallbackLabel,
}) {
  const [failed, setFailed] = useState(false);
  const label = fallbackLabel || alt || 'Jharkhand';

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-forest text-gold ${className}`}
        role="img"
        aria-label={label}
      >
        <span className="px-4 text-center text-xs font-semibold uppercase tracking-[0.2em] opacity-80">
          {label}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${imgClassName}`.trim()}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}
