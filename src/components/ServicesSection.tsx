import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import type { Language, ServiceCategoryId, ServiceItem } from '../types/salon';
import { formatPriceInr } from '../utils/bookingLogic';

interface ServicesSectionProps {
  copy: SiteCopy;
  language: Language;
  selectedServiceIds: string[];
  onSelectServiceForBooking: (service: ServiceItem) => void;
}

const CATEGORY_ORDER: ServiceCategoryId[] = ['all', 'hair', 'color', 'rituals', 'bridal'];

export function ServicesSection({
  copy,
  language,
  selectedServiceIds,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-white border-y border-[#E6E2DC]"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Heading & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E6E2DC]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
              {copy.services.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
              {copy.services.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#66615B] leading-relaxed">
              {copy.services.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.services.kicker}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F0EC] rounded-lg border border-[#E6E2DC]"
          >
            {CATEGORY_ORDER.map((categoryId) => {
              const isSelected = activeCategory === categoryId;
              return (
                <button
                  key={categoryId}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(categoryId)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#1C1A18] shadow-[0_1px_2px_rgba(28,26,24,0.08)]'
                      : 'text-[#66615B] hover:text-[#1C1A18]'
                  }`}
                >
                  {copy.services.categories[categoryId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Numbered Service Rows */}
        <div className="divide-y divide-[#E6E2DC]" data-testid="services-list">
          {filteredServices.map((service) => {
            const isAdded = selectedServiceIds.includes(service.id);
            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center transition-colors duration-200 hover:bg-[#FAF9F7] px-3 -mx-3 rounded-lg"
              >
                {/* Number & Title */}
                <div className="md:col-span-7 flex items-start gap-4 sm:gap-6">
                  <span className="font-display text-xs sm:text-sm text-[#9A7B56] tabular-nums pt-1 shrink-0">
                    {service.number}.
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-medium tracking-[-0.01em] text-[#1C1A18]">
                        {service.name[language]}
                      </h3>
                      {service.signature && (
                        <span className="text-xs text-[#7C6040] font-medium">
                          · {copy.services.signatureLabel}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#66615B] leading-relaxed max-w-[58ch]">
                      {service.description[language]}
                    </p>
                  </div>
                </div>

                {/* Duration & Price */}
                <div className="md:col-span-3 flex items-center md:flex-col md:items-end justify-between pl-8 md:pl-0 gap-1">
                  <p className="text-sm sm:text-base font-medium text-[#1C1A18] tabular-nums">
                    <span className="text-xs font-normal text-[#66615B]">
                      {copy.services.startingFrom}
                    </span>{' '}
                    {formatPriceInr(service.priceInr)}
                  </p>
                  <p className="text-xs text-[#66615B] tabular-nums">
                    {service.durationMin} {copy.services.minutesSuffix}
                  </p>
                </div>

                {/* Direct Pre-fill Booking Action */}
                <div className="md:col-span-2 flex md:justify-end pl-8 md:pl-0">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service)}
                    aria-label={`${isAdded ? copy.services.selectedAction : copy.services.reserveAction} ${service.name[language]}`}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-md border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isAdded
                        ? 'bg-[#1C1A18] text-white border-[#1C1A18]'
                        : 'text-[#1C1A18] bg-[#FAF9F7] border-[#E6E2DC] group-hover:bg-[#1C1A18] group-hover:text-white group-hover:border-[#1C1A18]'
                    }`}
                  >
                    <span>
                      {isAdded ? copy.services.selectedAction : copy.services.reserveAction}
                    </span>
                    {isAdded ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
