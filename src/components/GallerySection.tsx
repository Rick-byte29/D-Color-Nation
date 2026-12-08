import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS, SALON_INSTAGRAM_URL } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import type { Language } from '../types/salon';

interface GallerySectionProps {
  copy: SiteCopy;
  language: Language;
}

export function GallerySection({ copy, language }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
              {copy.gallery.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
              {copy.gallery.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#66615B] leading-relaxed">
              {copy.gallery.subtitle}
            </p>
          </div>

          <a
            href={SALON_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1A18] editorial-link self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-[#7C6040]" />
            <span>{copy.gallery.instagramCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Asymmetric Editorial Lookbook Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${colSpan} group flex flex-col`}
              >
                <div
                  className="relative overflow-hidden rounded-xl border border-[#E6E2DC] bg-[#F2F0EC] aspect-[4/3] md:aspect-auto md:h-[360px] lg:h-[410px]"
                >
                  <img
                    src={item.src}
                    alt={item.alt[language]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-medium text-[#1C1A18]">
                    {item.caption[language]}
                  </span>
                  <span className="text-[#66615B] shrink-0">
                    {item.category[language]}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
