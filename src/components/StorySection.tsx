import { motion } from 'motion/react';
import { SALON_IMAGES } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';

interface StorySectionProps {
  copy: SiteCopy;
}

export function StorySection({ copy }: StorySectionProps) {
  return (
    <section id="story" className="py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Prose */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] mb-3">
                {copy.story.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] leading-[1.15] text-[#1C1A18] text-balance">
                {copy.story.heading}
              </h2>
              <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#524E49] leading-[1.7] max-w-[65ch]">
                <p>{copy.story.paragraphOne}</p>
                <p>{copy.story.paragraphTwo}</p>
              </div>
            </div>

            {/* Quiet Editorial Statement */}
            <figure className="mt-10 pt-8 border-t border-[#E6E2DC]">
              <blockquote className="font-display text-lg sm:text-xl font-light leading-relaxed text-[#1C1A18]">
                &ldquo;{copy.story.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs text-[#66615B]">
                {copy.story.quoteCaption}
              </figcaption>
            </figure>
          </motion.div>

          {/* Right Architectural Studio Imagery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="h-full min-h-[340px] sm:min-h-[440px] overflow-hidden rounded-xl border border-[#E6E2DC] bg-[#F2F0EC]">
              <img
                src={SALON_IMAGES.heroRitual}
                alt="Serene limestone hair spa sanctuary at D' Color Nation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            </div>
          </motion.div>
        </div>

        {/* Clean Quantitative Studio Proof Row */}
        <div className="mt-14 pt-10 border-t border-[#E6E2DC] grid grid-cols-1 sm:grid-cols-3 gap-8">
          {copy.story.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-display text-3xl sm:text-4xl font-light tracking-tight text-[#1C1A18] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm text-[#66615B] leading-relaxed max-w-[30ch]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
