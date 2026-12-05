import { motion, useReducedMotion } from 'motion/react';
import { Crown, Gem, HeartHandshake, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_FEATURES, WhyChooseFeature } from '../utils/jewelleryLinks';

function FeatureIcon({ name }: { name: WhyChooseFeature['iconName'] }) {
  const iconClass = 'h-6 w-6 text-[#B68D40] transition-colors duration-300 group-hover:text-[#0B0B0A]';
  switch (name) {
    case 'crown':
      return <Crown className={iconClass} strokeWidth={1.6} />;
    case 'heart':
      return <HeartHandshake className={iconClass} strokeWidth={1.6} />;
    case 'gem':
      return <Gem className={iconClass} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className={iconClass} strokeWidth={1.6} />;
  }
}

export function WhyChooseSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-choose-us" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
            Why Choose Us
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1F1E1C] sm:text-4xl lg:text-5xl text-balance">
            The Mahendra Jewellers Promise
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#57524A]">
            Every visit is shaped by attentive care, refined craftsmanship, and collections curated to honour life&apos;s treasured moments.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col rounded-sm border border-[#1F1E1C]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_36px_rgba(17,17,16,0.06)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#D4AF37]/35 bg-[#FAF7F2] transition-colors duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]">
                <FeatureIcon name={feature.iconName} />
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#1F1E1C]">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#57524A]">
                {feature.description}
              </p>

              <div
                aria-hidden="true"
                className="mt-auto pt-6"
              >
                <div className="h-px w-10 bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#D4AF37]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
