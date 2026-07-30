import { useMemo } from 'react';

interface Orb {
  id: number;
  top: string;
  left: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
}

const PALETTE = [
  'rgba(6, 182, 212, 0.18)',
  'rgba(59, 130, 246, 0.15)',
  'rgba(14, 165, 233, 0.14)',
  'rgba(2, 132, 199, 0.12)',
];

export default function AnimatedBackground() {
  const orbs = useMemo<Orb[]>(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 280 + Math.random() * 260,
      color: PALETTE[i % PALETTE.length],
      duration: `${14 + Math.random() * 10}s`,
      delay: `${Math.random() * -12}s`,
    }));
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full blur-3xl animate-float"
          style={{
            top: orb.top,
            left: orb.left,
            width: orb.size,
            height: orb.size,
            background: orb.color,
            animationDuration: orb.duration,
            animationDelay: orb.delay,
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/40" />
    </div>
  );
}
