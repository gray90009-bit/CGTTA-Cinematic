'use client';

import { motion } from 'framer-motion';
import { ASSOCIATION, STATS } from '@/lib/data';
import AnimatedCounter from './AnimatedCounter';

export default function AboutSection() {
  const timeline = [
    { year: 'TTFI', label: 'Recognition by Table Tennis Federation of India' },
    { year: 'CGOA', label: 'Recognition by Chhattisgarh Olympic Association' },
    { year: 'GoCG', label: 'Department of Sports & Youth Welfare, Govt of CG' },
    { year: 'Now', label: 'Active across 28 districts of Chhattisgarh' }
  ];

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-12 gap-12 mb-24"
        >
          <div className="md:col-span-4">
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-flame-400 mb-6">
              <span className="inline-block w-8 h-px bg-flame-500 align-middle mr-3" />
              About
            </div>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              The state's <em className="text-gradient-flame not-italic">governing</em> body
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6 space-y-6 text-bone/80 text-lg leading-relaxed font-light">
            <p>{ASSOCIATION.description}</p>
            <p>{ASSOCIATION.mission}</p>
          </div>
        </motion.div>

        {/* Timeline / Recognitions */}
        <div className="grid md:grid-cols-4 gap-px bg-bone/10 mb-24">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-ink-950 p-8 hover:bg-ink-900 transition-colors duration-300"
            >
              <div className="font-display text-3xl mb-3 text-flame-500">{item.year}</div>
              <div className="text-sm text-bone/70 leading-relaxed">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="border-l border-flame-500/40 pl-4 md:pl-6"
            >
              <div className="text-5xl md:text-7xl mb-2 leading-none">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs uppercase tracking-wider text-bone/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
