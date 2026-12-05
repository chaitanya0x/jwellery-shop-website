import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const ABOUT_IMAGE = '/src/assets/images/about_heritage_showcase_1796448317355.jpg';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const handleExploreClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('collections');
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="bg-[#F3EDE2] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Portrait Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[360px] overflow-hidden rounded-sm border border-[#B68D40]/25 bg-[#141312] p-2 sm:p-3">
              <div className="relative h-full w-full overflow-hidden rounded-sm">
                {!imageError ? (
                  <img
                    src={ABOUT_IMAGE}
                    alt="Heirloom kundan necklace, delicate gold bangles, and solitaire ring curated at Mahendra Jewellers"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full items-center justify-center bg-[#141312] text-center text-sm text-[#E7D39F]">
                    Mahendra Jewellers Heritage Showcase
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Narrative Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: prefersReducedMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
              About Mahendra Jewellers
            </p>

            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.12] tracking-tight text-[#1F1E1C] sm:text-4xl lg:text-5xl text-balance">
              More Than Jewellery, It&apos;s a Legacy
            </h2>

            <div className="mt-6 h-px w-16 bg-[#B68D40]" aria-hidden="true" />

            <p className="mt-6 text-base leading-[1.8] text-[#3F3B34] sm:text-lg">
              At Mahendra Jewellers, we believe jewellery represents more than beauty. It represents emotions, memories, celebrations and timeless traditions. Our aim is to bring elegance and trust together through jewellery that makes every occasion special.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#1F1E1C]/10 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1F1E1C]">
                  Crafted With Grace
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57524A]">
                  Thoughtfully selected pieces suited to heirloom celebrations and everyday poise alike.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1F1E1C]">
                  Personal Warmth
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57524A]">
                  Attentive guidance in our showroom to help you choose a piece that feels unmistakably yours.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <a
                href="#collections"
                onClick={handleExploreClick}
                className="group inline-flex min-h-[44px] items-center gap-2.5 border-b border-[#9A7426] pb-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#1F1E1C] transition-colors hover:border-[#1F1E1C] hover:text-[#9A7426] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
              >
                <span>Explore Our Collections</span>
                <ArrowRight className="h-4 w-4 text-[#9A7426] transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
