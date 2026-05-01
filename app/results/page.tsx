'use client';

import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { ARCHIVE_YEARS } from '@/lib/data';

export default function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Results"
        title="Tournament archive"
        italicWord="archive"
        description="Records of state, district, and selection tournaments. Pulled from CGTTA's official archive."
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARCHIVE_YEARS.map((year, i) => (
              <motion.a
                key={year}
                href={`https://www.cgtta.in/student-zone.php?yid=${10 - i}`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative glass aspect-[4/5] p-8 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-flame-500/10 to-transparent" />
                <div className="relative">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-3">
                    Season
                  </div>
                  <div className="font-display text-7xl md:text-8xl text-gradient-flame">
                    {year}
                  </div>
                </div>
                <div className="relative font-mono text-xs uppercase tracking-wider text-bone/40 group-hover:text-bone transition-colors">
                  View results →
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 p-8 border border-amber/30 bg-amber/5"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-amber mb-2">
              Notice
            </div>
            <p className="text-sm text-bone/80 leading-relaxed">
              Results archive is currently maintained on the legacy system. A migration to a
              searchable database with player-level history is on the roadmap. Current archive
              covers seasons 2018 through 2021.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
