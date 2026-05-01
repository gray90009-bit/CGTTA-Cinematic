'use client';

import clsx from 'clsx';

const items = [
  'Sub-Junior',
  '★',
  'Junior',
  '★',
  'Youth',
  '★',
  'Senior',
  '★',
  'Veteran',
  '★',
  'Doubles',
  '★',
  'Mixed',
  '★'
];

export default function Marquee({ inverted = false }: { inverted?: boolean }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className={clsx(
        'overflow-hidden border-y py-6',
        inverted
          ? 'bg-flame-500 text-ink-950 border-flame-600'
          : 'bg-ink-950 text-bone border-bone/10'
      )}
    >
      <div className="marquee-track gap-12 whitespace-nowrap font-display text-3xl md:text-5xl uppercase tracking-wider">
        {repeated.map((item, i) => (
          <span key={i} className={clsx(item === '★' && 'text-flame-500')}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
