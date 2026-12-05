import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MapPin, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CollectionGroup,
  JEWELLERY_CATEGORIES,
  JewelleryCategory,
  STORE_MAPS_URL,
  buildCategoryWhatsAppUrl,
  filterCategories,
} from '../utils/jewelleryLinks';
import { JewelleryArtwork } from './JewelleryArtwork';

const FILTER_TABS: readonly { id: CollectionGroup; label: string }[] = [
  { id: 'all', label: 'All Collections' },
  { id: 'heritage', label: 'Gold, Diamond & Bridal' },
  { id: 'forms', label: 'Signature Silhouettes' },
];

export function CollectionSection() {
  const [activeFilter, setActiveFilter] = useState<CollectionGroup>('all');
  const [selectedCategory, setSelectedCategory] = useState<JewelleryCategory | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories = filterCategories(JEWELLERY_CATEGORIES, activeFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCategory(null);
      }
    };
    if (selectedCategory) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCategory]);

  return (
    <section id="collections" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7426]">
              Our Collections
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#1F1E1C] sm:text-4xl lg:text-5xl text-balance">
              Crafted for Every Cherished Occasion
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57524A]">
              Explore our curated showcase across fine metals, diamonds, bridal treasures, and timeless silhouettes—crafted to be experienced in person.
            </p>
          </motion.div>

          {/* Interactive filter controls */}
          <div
            role="tablist"
            aria-label="Filter jewellery collections"
            className="inline-flex flex-wrap items-center gap-1 rounded-sm border border-[#1F1E1C]/10 bg-[#F3EDE2] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40] ${
                    isActive
                      ? 'bg-[#111110] text-[#E7D39F] shadow-sm'
                      : 'text-[#4A463F] hover:text-[#111110]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Grid */}
        <div
          data-testid="collection-grid"
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleCategories.map((category, index) => {
            const hasPhoto = Boolean(category.imageSrc) && !brokenImages[category.id];
            return (
              <motion.article
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : (index % 4) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col overflow-hidden rounded-sm border border-[#1F1E1C]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/75 hover:shadow-[0_18px_40px_rgba(17,17,16,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-label={`Explore ${category.title}`}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141312]">
                    {hasPhoto && category.imageSrc ? (
                      <img
                        src={category.imageSrc}
                        alt={category.imageAlt || category.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [category.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                    ) : (
                      <JewelleryArtwork kind={category.artworkKind || 'necklaces'} />
                    )}

                    {/* Subtle gold inner border reveal on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 border border-[#D4AF37]/0 transition-colors duration-300 group-hover:border-[#D4AF37]/40"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A7426]">
                        {category.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1F1E1C] transition-colors duration-200 group-hover:text-[#9A7426]">
                        {category.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#1F1E1C]/8 pt-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A463F] transition-colors group-hover:text-[#111110]">
                      <span>View Showcase</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B68D40] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Accessible Category Detail Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            key="category-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCategory(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0A]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-category-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-[#D4AF37]/35 bg-[#FAF7F2] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label={`Close ${selectedCategory.title} details`}
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#0B0B0A]/80 text-[#E7D39F] transition-colors hover:bg-[#0B0B0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#141312]">
                  {selectedCategory.imageSrc && !brokenImages[selectedCategory.id] ? (
                    <img
                      src={selectedCategory.imageSrc}
                      alt={selectedCategory.imageAlt || selectedCategory.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <JewelleryArtwork kind={selectedCategory.artworkKind || 'necklaces'} />
                  )}
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div className="pr-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7426]">
                      {selectedCategory.subtitle}
                    </p>
                    <h3
                      id="modal-category-title"
                      className="mt-2 font-display text-3xl font-semibold text-[#1F1E1C]"
                    >
                      {selectedCategory.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#4A463F]">
                      {selectedCategory.description}
                    </p>
                    <p className="mt-5 border-t border-[#1F1E1C]/10 pt-4 text-xs text-[#57524A]">
                      {selectedCategory.occasions}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <a
                      href={buildCategoryWhatsAppUrl(selectedCategory.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#111110] px-5 py-2.5 text-sm font-semibold text-[#E7D39F] transition-colors hover:bg-[#24221F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#25D366]" />
                      <span>Inquire on WhatsApp</span>
                    </a>
                    <a
                      href={STORE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#1F1E1C]/20 px-5 py-2.5 text-sm font-semibold text-[#1F1E1C] transition-colors hover:border-[#B68D40] hover:bg-[#F3EDE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
                    >
                      <MapPin className="h-4 w-4 text-[#9A7426]" />
                      <span>Visit Store to View</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
