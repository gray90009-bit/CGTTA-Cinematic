'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { EVENTS } from '@/lib/data';
import clsx from 'clsx';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

const statusColor = {
  upcoming: 'text-amber border-amber/40 bg-amber/5',
  ongoing: 'text-flame-400 border-flame-500/50 bg-flame-500/10',
  past: 'text-bone/40 border-bone/15 bg-transparent'
} as const;

export default function EventsSection() {
  return (
    <section id="events" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-16 flex-wrap gap-4"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-flame-400 mb-4">
              <span className="inline-block w-8 h-px bg-flame-500 align-middle mr-3" />
              Tournaments
            </div>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              On <em className="text-gradient-flame not-italic">court</em>
            </h2>
          </div>
          <Link href="/events" className="btn-ghost" data-cursor-hover>
            All events →
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="group relative glass p-8 rounded-sm overflow-hidden"
              data-cursor-hover
            >
              {/* Hover glow */}
              <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute -inset-px bg-gradient-to-br from-flame-500/30 via-transparent to-amber/20 blur-md" />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={clsx(
                      'inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 border rounded-full',
                      statusColor[event.status]
                    )}
                  >
                    {event.status === 'ongoing' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    )}
                    {event.status}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-bone/40">
                    {event.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl uppercase leading-tight mb-4 group-hover:text-flame-400 transition-colors">
                  {event.title}
                </h3>

                <p className="text-sm text-bone/60 leading-relaxed mb-6 line-clamp-3">
                  {event.description}
                </p>

                <div className="border-t border-bone/10 pt-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone/40 mb-1">
                      Date
                    </div>
                    <div className="text-bone/90">{formatDate(event.date)}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone/40 mb-1">
                      Venue
                    </div>
                    <div className="text-bone/90 line-clamp-1">{event.venue}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
