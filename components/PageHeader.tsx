'use client';

import { motion } from 'framer-motion';

export default function PageHeader({
  eyebrow,
  title,
  italicWord,
  description
}: {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
}) {
  const renderTitle = () => {
    if (!italicWord) return title;
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <em className="text-gradient-flame not-italic">{italicWord}</em>
        {parts[1]}
      </>
    );
  };

  return (
    <section className="relative pt-40 pb-20 px-6 border-b border-bone/10">
      <div
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          background:
            'radial-gradient(circle at 30% 50%, rgba(255, 77, 20, 0.15), transparent 60%)'
        }}
      />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-flame-400 mb-6"
        >
          <span className="inline-block w-8 h-px bg-flame-500 align-middle mr-3" />
          {eyebrow}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.85] uppercase tracking-tight mb-6"
        >
          {renderTitle()}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-bone/70 max-w-2xl font-light leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
