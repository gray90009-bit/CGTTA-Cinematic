'use client';

import { motion } from 'framer-motion';
import PageHeader from '@/components/PageHeader';
import { CONTACT } from '@/lib/data';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        italicWord="touch"
        description="Office at Sapre School, Budhapara, Raipur. Open for tournament queries, registration, and district association coordination."
      />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-3">
                Email
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="font-display text-3xl md:text-5xl text-gradient-flame block"
                data-cursor-hover
              >
                {CONTACT.email}
              </a>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-3">
                Phone
              </div>
              <div className="space-y-2">
                {CONTACT.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, '')}`}
                    className="font-display text-3xl md:text-4xl block hover:text-flame-400 transition-colors"
                    data-cursor-hover
                  >
                    {p}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-flame-400 mb-3">
                Address
              </div>
              <div className="text-xl text-bone/80 leading-relaxed">
                {CONTACT.address.line1}
                <br />
                {CONTACT.address.line2}
                <br />
                {CONTACT.address.state}, {CONTACT.address.country}
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={(e) => e.preventDefault()}
            className="glass p-8 space-y-5"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-bone/40 mb-4">
              Send a message
            </div>
            {[
              { label: 'Name', type: 'text' },
              { label: 'Email', type: 'email' },
              { label: 'Subject', type: 'text' }
            ].map((field) => (
              <div key={field.label}>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-bone/50 mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  className="w-full bg-transparent border-b border-bone/20 focus:border-flame-500 outline-none py-2 text-bone"
                />
              </div>
            ))}
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-bone/50 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full bg-transparent border-b border-bone/20 focus:border-flame-500 outline-none py-2 text-bone resize-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Send message
            </button>
            <p className="text-[10px] font-mono uppercase tracking-wider text-bone/40">
              ⚠ Form is presentational. Wire to a backend (Resend, Formspree, or custom API) before
              shipping.
            </p>
          </motion.form>
        </div>
      </section>
    </>
  );
}
