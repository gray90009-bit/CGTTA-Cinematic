'use client';

import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { ARCHIVE_YEARS } from '@/lib/data';

export default function RankingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rankings"
        title="State rankings"
        italicWord="rankings"
        description="Official state-level ranking lists for registered players, by year."
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARCHIVE_YEARS.map((year, i) => (
              <motion.a
                key={year}
                href={`https://www.cgtta.in/rankinglist.php?rid=${10 - i}`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative glass aspect-[4/5] p-8 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-amber/10 to-transparent" />
                <div className="relative">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber mb-3">
                    Year
                  </div>
                  <div className="font-display text-7xl md:text-8xl">
                    {year}
                  </div>
                </div>
                <div className="relative font-mono text-xs uppercase tracking-wider text-bone/40 group-hover:text-bone transition-colors">
                  Ranking list →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
