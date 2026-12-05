import { useReducedMotion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { STORE_MAPS_URL, buildWhatsAppUrl } from '../utils/jewelleryLinks';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-5 w-5 sm:h-6 sm:w-6 fill-current"
    >
      <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16.01c0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.54-1.71a12.76 12.76 0 0 0 6.37 1.7h.01c7.07 0 12.81-5.74 12.81-12.81 0-3.42-1.33-6.64-3.75-9.06A12.72 12.72 0 0 0 16.01 3.2Zm7.48 18.23c-.31.88-1.8 1.68-2.49 1.78-.63.09-1.43.13-2.31-.15-.53-.17-1.22-.4-2.1-.78-3.7-1.6-6.11-5.34-6.3-5.59-.18-.25-1.5-2-1.5-3.82 0-1.82.95-2.71 1.29-3.08.34-.37.74-.46.99-.46.25 0 .49 0 .71.01.23.01.53-.09.83.63.31.74 1.05 2.56 1.14 2.75.09.19.15.4.03.65-.12.25-.18.4-.37.62-.18.22-.39.49-.55.66-.18.18-.38.38-.16.75.22.37.96 1.59 2.07 2.57 1.42 1.26 2.62 1.66 2.99 1.84.37.19.59.16.81-.09.22-.25.93-1.08 1.17-1.45.25-.37.49-.31.83-.18.34.12 2.16 1.02 2.53 1.2.37.19.62.28.71.43.09.16.09.9-.22 1.78Z" />
    </svg>
  );
}

export function FloatingActions() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:gap-2.5"
    >
      {/* Floating WhatsApp Button */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none mr-2.5 hidden rounded-sm bg-[#0B0B0A] px-2.5 py-1 text-xs font-medium text-[#E7D39F] opacity-0 shadow-lg ring-1 ring-[#D4AF37]/30 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block whitespace-nowrap"
        >
          Chat With Us
        </span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat With Us on WhatsApp"
          title="Chat With Us"
          className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:scale-105 hover:bg-[#22c55e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
            prefersReducedMotion ? '' : 'animate-soft-float'
          }`}
        >
          <WhatsAppIcon />
        </a>
      </div>

      {/* Directly below: Google Maps Get Directions Button */}
      <div className="group relative flex items-center">
        <span
          role="tooltip"
          className="pointer-events-none mr-2.5 hidden rounded-sm bg-[#0B0B0A] px-2.5 py-1 text-xs font-medium text-[#E7D39F] opacity-0 shadow-lg ring-1 ring-[#D4AF37]/30 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:block whitespace-nowrap"
        >
          Visit Our Store
        </span>
        <a
          href={STORE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Our Store - Get Directions"
          title="Visit Our Store"
          className="inline-flex min-h-[40px] sm:min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/75 bg-[#0B0B0A]/95 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#E7D39F] shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4AF37] hover:text-[#0B0B0A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
