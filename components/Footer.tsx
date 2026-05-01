'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { CONTACT, ASSOCIATION, NAVIGATION } from '@/lib/data';

export default function Footer() {
  return (
    <>
      {/* Big CTA */}
      <section className="relative py-32 px-6 overflow-hidden border-y border-bone/10">
        <div className="max-w-7xl mx-auto relative">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3rem,10vw,9rem)] uppercase leading-[0.85] tracking-tight"
          >
            Play.<br />
            <em className="text-gradient-flame not-italic">Compete.</em><br />
            Belong.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <Link href="/contact" className="btn-primary" data-cursor-hover>
              Get in touch
            </Link>
            <Link href="/events" className="btn-ghost" data-cursor-hover>
              Upcoming tournaments
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="relative px-6 py-16 bg-ink-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-flame-500 to-amber flex items-center justify-center">
                  <span className="font-display text-ink-950 text-xl leading-none">C</span>
                </div>
                <div>
                  <div className="font-display text-xl tracking-wide leading-none">CGTTA</div>
                  <div className="font-mono text-[10px] text-bone/50 uppercase tracking-widest mt-0.5">
                    Est. Chhattisgarh
                  </div>
                </div>
              </div>
              <p className="text-sm text-bone/60 max-w-md leading-relaxed">
                {ASSOCIATION.name}. Recognized by the Table Tennis Federation of India,
                Chhattisgarh Olympic Association, and the Department of Sports & Youth Welfare,
                Government of Chhattisgarh.
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                Contact
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-flame-400 transition-colors">
                    {CONTACT.email}
                  </a>
                </li>
                {CONTACT.phones.map((p) => (
                  <li key={p}>
                    <a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-flame-400 transition-colors">
                      {p}
                    </a>
                  </li>
                ))}
                <li className="text-bone/60 pt-2">
                  {CONTACT.address.line1}
                  <br />
                  {CONTACT.address.line2}, {CONTACT.address.state}
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-bone/40 mb-4">
                Navigate
              </div>
              <ul className="space-y-2 text-sm">
                {NAVIGATION.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-flame-400 transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-bone/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-bone/40">
            <div className="font-mono uppercase tracking-wider">
              © {new Date().getFullYear()} CGTTA · All rights reserved
            </div>
            <div className="font-mono uppercase tracking-wider">
              Built for Chhattisgarh Table Tennis
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
