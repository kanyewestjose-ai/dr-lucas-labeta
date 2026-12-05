import { Star } from 'lucide-react';

type StarsProps = { size?: number; muted?: boolean; className?: string; label?: string };

export function Stars({ size = 15, muted = false, className = '', label = 'Cinco estrelas' }: StarsProps) {
  return (
    <span role="img" aria-label={label} className={`inline-flex items-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          aria-hidden="true"
          className={muted ? 'fill-slate-200 text-slate-300' : 'fill-star text-star'}
        />
      ))}
    </span>
  );
}
