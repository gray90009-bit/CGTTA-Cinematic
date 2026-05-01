'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRef } from 'react';

const FloatingBall3D = dynamic(() => import('./FloatingBall3D'), {
  ssr: false,
  loading: () => null
});

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Kinetic typography stagger
  const headline = ['Chhattisgarh', 'Table', 'Tennis'];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden pt-24 custom-cursor-area"
    >
      {/* Background layers */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -z-10"
      >
        {/* Gradient mesh background — replace with video if available */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 20% 30%, rgba(255, 77, 20, 0.25) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255, 184, 0, 0.18) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(11, 37, 69, 0.4) 0%, transparent 70%)'
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #F5F1E8 1px, transparent 1px), linear-gradient(to bottom, #F5F1E8 1px, transparent 1px)',
            backgroundSize: '80px 80px'
          }}
        />
      </motion.div>

      {/* 3D ball top right */}
      <div className="absolute top-1/4 right-[5%] w-[280px] h-[280px] md:w-[400px] md:h-[400px] hidden md:block">
        <FloatingBall3D />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="block w-12 h-px bg-flame-500" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-flame-400">
            Recognized · TTFI · CGOA
          </span>
        </motion.div>

        {/* Headline — word stagger */}
        <h1 className="font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tight uppercase mb-8">
          {headline.map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.3 + i * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="block overflow-hidden"
            >
              <span
                className={
                  i === 1
                    ? 'inline-block text-gradient-flame italic font-light'
                    : 'inline-block'
                }
              >
                {word}
              </span>
            </motion.span>
          ))}
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-lg md:text-xl text-bone/70 max-w-md font-light leading-relaxed"
          >
            The official governing body for Table Tennis in Chhattisgarh — building
            champions across <span className="text-bone">28 districts</span> since
            registration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link href="/events" className="btn-primary group" data-cursor-hover>
              <span className="relative z-10 flex items-center gap-2">
                Tournaments
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M1 8h14M9 2l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </Link>
            <Link href="/about" className="btn-ghost" data-cursor-hover>
              About CGTTA
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-bone/40">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-12 bg-gradient-to-b from-bone/40 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
