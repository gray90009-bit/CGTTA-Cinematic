'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

// Placeholder gradients to demo the masonry feel.
// Real build wires this to cgtta.in image set or a Sanity/Contentful image library.
const placeholders = [
  { aspect: 'aspect-[4/5]', from: '#FF4D14', to: '#0B2545' },
  { aspect: 'aspect-square', from: '#FFB800', to: '#13315C' },
  { aspect: 'aspect-[3/4]', from: '#0B2545', to: '#FF4D14' },
  { aspect: 'aspect-[4/3]', from: '#13315C', to: '#FFB800' },
  { aspect: 'aspect-[3/4]', from: '#FF4D14', to: '#13315C' },
  { aspect: 'aspect-square', from: '#FFB800', to: '#0B2545' }
];

export default function GallerySection() {
  return (
    <section id="gallery" className="relative py-32 px-6">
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
              Gallery
            </div>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              In <em className="text-gradient-flame not-italic">motion</em>
            </h2>
          </div>
          <Link href="/gallery" className="btn-ghost" data-cursor-hover>
            View all →
          </Link>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {placeholders.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className={`break-inside-avoid ${p.aspect} relative overflow-hidden cursor-pointer group`}
              data-cursor-hover
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${p.from} 0%, ${p.to} 100%)`
                }}
              />
              <div className="absolute inset-0 bg-ink-950/40 group-hover:bg-ink-950/20 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-end p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-bone/80">
                  Frame · {String(i + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
