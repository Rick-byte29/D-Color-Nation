import { SALON_BRANDS } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import type { Language } from '../types/salon';

interface BrandsMarqueeSectionProps {
  copy: SiteCopy;
  language: Language;
}

export function BrandsMarqueeSection({
  copy,
  language,
}: BrandsMarqueeSectionProps) {
  return (
    <section
      aria-label={copy.brands.label}
      data-testid="brands-marquee-section"
      className="py-10 sm:py-12 bg-[#FAF9F7] border-b border-[#E6E2DC] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 mb-6">
        <p className="text-xs font-medium text-[#7C6040] tracking-[0.04em] text-center">
          {copy.brands.label}
        </p>
      </div>

      {/* Single-line infinite looping marquee band */}
      <div className="brands-marquee-viewport relative w-full overflow-hidden">
        <div className="brands-marquee-track" data-testid="brands-marquee-track">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center shrink-0 list-none m-0 p-0"
            >
              {SALON_BRANDS.map((brand) => (
                <li
                  key={`${dupIndex}-${brand.id}`}
                  className="flex items-center shrink-0 whitespace-nowrap"
                >
                  <div className="group flex items-baseline gap-2.5 px-6 sm:px-9 py-1 transition-opacity duration-200 hover:opacity-100 opacity-85">
                    <span className="font-display text-lg sm:text-xl font-normal tracking-[-0.015em] text-[#1C1A18] transition-colors duration-200 group-hover:text-[#7C6040]">
                      {brand.name}
                    </span>
                    <span className="text-xs text-[#66615B]">
                      {brand.category[language]}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-[#C8C0B4] select-none text-sm"
                  >
                    ·
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
