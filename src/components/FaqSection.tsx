import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import type { Language } from '../types/salon';
import { buildWhatsAppUrl } from '../utils/bookingLogic';

interface FaqSectionProps {
  copy: SiteCopy;
  language: Language;
}

export function FaqSection({ copy, language }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 px-4 sm:px-8 bg-white border-t border-[#E6E2DC]"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left Intro */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
            {copy.faq.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
            {copy.faq.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#66615B] leading-relaxed">
            {copy.faq.subtitle}
          </p>

          <div className="mt-8 pt-6 border-t border-[#E6E2DC]">
            <p className="text-sm text-[#524E49] mb-3">
              {copy.faq.stillHaveQuestions}
            </p>
            <a
              href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1A18] editorial-link"
            >
              <MessageCircle className="w-4 h-4 text-[#7C6040]" />
              <span>{copy.faq.conciergeCta}</span>
            </a>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#E6E2DC] border-t border-b border-[#E6E2DC]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-normal text-[#1C1A18] group-hover:text-[#7C6040] transition-colors">
                    {item.question[language]}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#66615B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1C1A18]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm sm:text-[15px] text-[#66615B] leading-[1.7] max-w-[62ch]">
                        {item.answer[language]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
