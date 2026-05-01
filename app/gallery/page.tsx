'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '@/components/PageHeader';

// Demo placeholders. In a real build, these come from a CMS image bucket.
const items = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  aspect: ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/3]'][i % 4],
  from: ['#FF4D14', '#FFB800', '#0B2545', '#13315C'][i % 4],
  to: ['#0B2545', '#13315C', '#FF4D14', '#FFB800'][i % 4]
}));

export default function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="The visual record"
        italicWord="visual"
        description="Moments from training camps, championships, and presentations."
      />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (i % 8) * 0.04, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className={`break-inside-avoid ${item.aspect} relative w-full overflow-hidden cursor-zoom-in group block`}
                data-cursor-hover
              >
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.from} 0%, ${item.to} 100%)`
                  }}
                />
                <div className="absolute inset-0 bg-ink-950/30 group-hover:bg-ink-950/10 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-bone/80">
                    #{String(i + 1).padStart(3, '0')}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-ink-950/95 backdrop-blur-xl flex items-center justify-center p-6 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl aspect-[4/3]"
              style={{
                background: `linear-gradient(135deg, ${items[active].from} 0%, ${items[active].to} 100%)`
              }}
            />
            <button
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 w-12 h-12 border border-bone/20 hover:border-bone flex items-center justify-center"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
