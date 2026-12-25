import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  rotation: number;
}

const COLORS = ['#C5A77B', '#B58B9A', '#805C68', '#E9D9D0', '#FFFCF8'];

export function ConfettiBurst({ trigger }: { trigger: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger <= 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const batch: Particle[] = Array.from({ length: 34 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.25;
      const speed = 90 + Math.random() * 190;
      return {
        id: trigger * 100 + i,
        x: 50,
        y: 45,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed - 60,
        size: 5 + (i % 4) * 2,
        color: COLORS[i % COLORS.length],
        rotation: (i * 37) % 360,
      };
    });

    setParticles(batch);
    const timer = window.setTimeout(() => setParticles([]), 1150);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (particles.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute block rounded-full transition-all duration-1000 ease-out"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: p.color === '#C5A77B' ? '0 0 8px rgba(197,167,123,0.6)' : undefined,
            opacity: 0,
            transform: `translate(${p.dx}px, ${p.dy}px) rotate(${p.rotation + 180}deg)`,
            animation: 'confettiPop 1100ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        />
      ))}
      <style>{`
        @keyframes confettiPop {
          0% { opacity: 1; transform: translate(0px, 0px) scale(1); }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
