'use client';

import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { OFFICE_BEARERS } from '@/lib/data';

const groups: { key: string; label: string; categories: string[] }[] = [
  { key: 'leadership', label: 'Leadership', categories: ['leadership'] },
  { key: 'patrons', label: 'Patrons & Advisors', categories: ['patron'] },
  { key: 'vps', label: 'Vice Presidents', categories: ['vp', 'asso-vp'] },
  { key: 'jts', label: 'Joint Secretaries', categories: ['jt-secretary'] },
  { key: 'committee', label: 'Executive Committee', categories: ['committee'] }
];

export default function OfficeBearersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Office Bearers"
        title="The team"
        italicWord="team"
        description="The elected and appointed officials governing the Chhattisgarh Table Tennis Association."
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {groups.map((group) => {
            const members = OFFICE_BEARERS.filter((m) =>
              group.categories.includes(m.category)
            );
            if (!members.length) return null;
            return (
              <div key={group.key}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="flex items-end justify-between mb-10 border-b border-bone/10 pb-4"
                >
                  <h2 className="font-display text-3xl md:text-5xl uppercase">
                    {group.label}
                  </h2>
                  <span className="font-mono text-xs uppercase tracking-wider text-bone/40">
                    {String(members.length).padStart(2, '0')} members
                  </span>
                </motion.div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {members.map((m, i) => (
                    <motion.div
                      key={m.name}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ delay: i * 0.04, duration: 0.5 }}
                      whileHover={{ y: -4 }}
                      className="group glass p-6 aspect-[4/5] flex flex-col justify-between relative overflow-hidden"
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-flame-500/10 via-transparent to-amber/10" />
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-flame-500/30 to-ink-800 flex items-center justify-center mb-4 border border-bone/10">
                          <span className="font-display text-2xl text-bone/60">
                            {m.name.split(' ').slice(-1)[0][0]}
                          </span>
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-2">
                          {m.role}
                        </div>
                        <div className="font-display text-xl uppercase leading-tight">
                          {m.name}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
