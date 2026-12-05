import { useReducedMotion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  FOOTER_QUICK_LINKS,
  STORE_MAPS_URL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsAppUrl,
} from '../utils/jewelleryLinks';

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  const handleScroll = (href: `#${string}`) => {
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#0B0B0A] text-[#E7D39F]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('#home');
              }}
              className="font-display text-2xl font-semibold tracking-[0.18em] text-[#E7D39F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {BRAND_NAME}
            </a>
            <p className="mt-3 font-display text-lg italic text-[#C9A45C]">
              {BRAND_TAGLINE}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(link.href);
                    }}
                    className="inline-block py-0.5 text-[#FAF7F2]/80 transition-colors hover:text-[#E7D39F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-1 text-[#FAF7F2]/85 transition-colors hover:text-[#E7D39F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>WhatsApp: {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </div>
              <div>
                <a
                  href={STORE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-1 text-[#FAF7F2]/85 transition-colors hover:text-[#E7D39F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#D4AF37]/15 pt-8 pb-16 sm:pb-4 text-center sm:text-left">
          <p className="text-xs tracking-wide text-[#FAF7F2]/65">
            © 2026 Mahendra Jewellers. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
