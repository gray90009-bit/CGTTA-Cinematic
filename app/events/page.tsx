'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { EVENTS } from '@/lib/data';
import clsx from 'clsx';

const filters = ['all', 'upcoming', 'ongoing', 'past'] as const;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

export default function EventsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all');
  const filtered = filter === 'all' ? EVENTS : EVENTS.filter((e) => e.status === filter);

  return (
    <>
      <PageHeader
        eyebrow="Tournaments"
        title="Calendar"
        italicWord="Calendar"
        description="State, district, and national-level competitions across age categories."
      />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 mb-12 border-b border-bone/10 pb-4 overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={clsx(
                  'px-5 py-2 text-xs uppercase tracking-wider font-mono transition-all',
                  filter === f
                    ? 'bg-flame-500 text-ink-950'
                    : 'border border-bone/20 text-bone/60 hover:text-bone hover:border-bone/40'
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-px bg-bone/10"
            >
              {filtered.map((event, i) => (
                <motion.article
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group bg-ink-950 hover:bg-ink-900 transition-colors p-6 md:p-8 grid md:grid-cols-12 gap-4 md:gap-8 items-center"
                >
                  <div className="md:col-span-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-1">
                      {event.category}
                    </div>
                    <div className="font-display text-2xl md:text-3xl">
                      {formatDate(event.date)}
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-display text-xl md:text-2xl uppercase mb-2 group-hover:text-flame-400 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm text-bone/60 leading-relaxed">{event.description}</p>
                  </div>
                  <div className="md:col-span-3 text-sm">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone/40 mb-1">
                      Venue
                    </div>
                    <div className="text-bone/80">{event.venue}</div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
