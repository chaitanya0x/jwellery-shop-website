import { motion, useReducedMotion } from 'motion/react';
import { MapPin, MessageCircle } from 'lucide-react';
import {
  STORE_MAPS_URL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../utils/jewelleryLinks';

export function StoreVisitSection() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#111110] py-20 sm:py-28 text-[#FAF7F2]"
    >
      {/* Subtle radial champagne warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Visit Our Showroom
          </p>

          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl text-balance">
            We&apos;d Love to Welcome You
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
          />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/80 sm:text-lg">
            Experience the beauty of our collections in person. Visit Mahendra Jewellers and discover jewellery that makes every moment memorable.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#25D366] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0B0B0A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2be070] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={STORE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#D4AF37]/75 bg-[#D4AF37]/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#E7D39F] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4AF37] hover:text-[#0B0B0A] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <MapPin className="h-4 w-4" />
              <span>Get Store Directions</span>
            </a>
          </div>

          <p className="mt-7 text-xs tracking-[0.12em] text-[#E7D39F]/70">
            WhatsApp Concierge · {WHATSAPP_NUMBER_DISPLAY}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
