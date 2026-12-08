import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import type { Language } from '../types/salon';

interface TestimonialsSectionProps {
  copy: SiteCopy;
  language: Language;
}

export function TestimonialsSection({ copy, language }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" className="py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
            {copy.testimonials.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
            {copy.testimonials.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#66615B] leading-relaxed">
            {copy.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between p-7 sm:p-8 rounded-xl border border-[#E6E2DC] bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs text-[#7C6040] mb-4">
                  {item.serviceReceived[language]}
                </p>
                <blockquote className="text-[15px] text-[#35322E] leading-[1.7]">
                  &ldquo;{item.quote[language]}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-8 pt-5 border-t border-[#E6E2DC]">
                <p className="font-display text-sm font-medium text-[#1C1A18]">
                  {item.author}
                </p>
                <p className="text-xs text-[#66615B] mt-0.5">
                  {item.roleAndCity[language]}
                </p>
                <p className="text-xs text-[#7C6040] mt-2">
                  {item.outcome[language]}
                </p>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
