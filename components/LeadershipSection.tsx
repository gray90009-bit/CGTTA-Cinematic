'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { OFFICE_BEARERS } from '@/lib/data';
import Link from 'next/link';

function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -10;
    const rotateY = (x - 0.5) * 10;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0) rotateY(0) translateZ(0)');
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.7 }}
      style={{ transform, transformStyle: 'preserve-3d', transition: 'transform 0.2s ease-out' }}
      className="relative"
    >
      {children}
    </motion.div>
  );
}

export default function LeadershipSection() {
  const leaders = OFFICE_BEARERS.filter((b) => b.category === 'leadership');

  return (
    <section className="relative py-32 px-6 bg-ink-900/40">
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
              Leadership
            </div>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              The <em className="text-gradient-flame not-italic">core</em>
            </h2>
          </div>
          <Link href="/office-bearers" className="btn-ghost" data-cursor-hover>
            All bearers →
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {leaders.map((leader, i) => (
            <TiltCard key={leader.name} index={i}>
              <div className="relative aspect-[3/4] glass overflow-hidden group">
                {/* Placeholder portrait — replace with real cgtta.in/admin/uploads/* photos */}
                <div className="absolute inset-0 bg-gradient-to-b from-flame-500/20 via-ink-800 to-ink-950">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-9xl text-bone/10">
                      {leader.name.split(' ').slice(-1)[0][0]}
                    </span>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-2">
                    {leader.role}
                  </div>
                  <div className="font-display text-2xl uppercase leading-tight">
                    {leader.name}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 border border-flame-500/0 group-hover:border-flame-500/40 transition-colors duration-500 pointer-events-none" />
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
