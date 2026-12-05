import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { BRAND_NAME } from '../utils/jewelleryLinks';
import { GoldParticles } from './GoldParticles';

const HERO_IMAGE = '/src/assets/images/hero_royal_jewellery_1796448317215.jpg';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0B0B0A] pt-20"
    >
      {/* Background image with slow zoom and subtle scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 will-change-transform"
      >
        {!imageError ? (
          <img
            src={HERO_IMAGE}
            alt="Exquisite handcrafted 22k gold and diamond necklace on royal black velvet at Mahendra Jewellers"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover object-center ${
              prefersReducedMotion ? '' : 'animate-ken-burns'
            }`}
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_35%,#2b2212_0%,#0B0B0A_70%)]" />
        )}
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0B0B0A]/45 sm:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/92 via-[#0B0B0A]/75 to-[#0B0B0A]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-transparent to-[#0B0B0A]/45"
      />

      {/* Lightweight gold dust particles */}
      <GoldParticles />

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#E7D39F]"
          >
            {BRAND_NAME}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl text-balance"
          >
            Elegance That Lasts Forever
          </motion.h1>

          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 h-px w-20 origin-left bg-[#D4AF37]"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg"
          >
            Discover timeless beauty, exceptional craftsmanship and jewellery that celebrates every special moment.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#collections"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('collections');
              }}
              className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm bg-[#D4AF37] px-7 py-3 text-sm font-semibold tracking-wide text-[#0B0B0A] transition-all duration-200 hover:bg-[#E7D39F] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7D39F]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget('contact');
              }}
              className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#E7D39F]/55 bg-[#0B0B0A]/45 px-7 py-3 text-sm font-semibold tracking-wide text-[#FAF7F2] backdrop-blur-sm transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:text-[#E7D39F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
