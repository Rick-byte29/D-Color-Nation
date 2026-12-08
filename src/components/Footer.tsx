import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { SALON_INSTAGRAM_URL } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';
import { buildWhatsAppUrl } from '../utils/bookingLogic';

interface FooterProps {
  copy: SiteCopy;
  onBookClick: () => void;
}

export function Footer({ copy, onBookClick }: FooterProps) {
  return (
    <footer className="bg-[#FAF9F7] border-t border-[#E6E2DC] pt-16 pb-12 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E6E2DC]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-medium tracking-[-0.02em] text-[#1C1A18]"
            >
              {copy.brandName}
            </a>
            <p className="mt-4 text-sm text-[#66615B] leading-relaxed max-w-sm">
              {copy.footer.tagline}
            </p>
            <button
              type="button"
              onClick={onBookClick}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#1C1A18] text-white rounded-md hover:bg-[#332F2B] transition-colors cursor-pointer"
            >
              <span>{copy.nav.bookCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <h3 className="text-xs font-medium text-[#7C6040] mb-3">
              {copy.footer.visitHeading}
            </h3>
            <p className="text-[#1C1A18]">{copy.footer.addressLine1}</p>
            <p className="text-[#66615B]">{copy.footer.addressLine2}</p>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <h3 className="text-xs font-medium text-[#7C6040] mb-3">
              {copy.footer.hoursHeading}
            </h3>
            <p className="text-[#1C1A18] tabular-nums">{copy.footer.hoursDetail}</p>
          </div>

          <div className="md:col-span-2 space-y-3 text-sm">
            <h3 className="text-xs font-medium text-[#7C6040] mb-3">
              {copy.footer.connectHeading}
            </h3>
            <div className="flex flex-col space-y-2.5">
              <a
                href={SALON_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1C1A18] hover:text-[#7C6040] transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>{copy.footer.instagramLabel}</span>
              </a>
              <a
                href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1C1A18] hover:text-[#7C6040] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{copy.footer.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#66615B]">
          <p>© {new Date().getFullYear()} {copy.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#story" className="hover:text-[#1C1A18] transition-colors">
              {copy.nav.story}
            </a>
            <a href="#services" className="hover:text-[#1C1A18] transition-colors">
              {copy.nav.services}
            </a>
            <a href="#booking" className="hover:text-[#1C1A18] transition-colors">
              {copy.nav.bookCta}
            </a>
            <a href="#faq" className="hover:text-[#1C1A18] transition-colors">
              {copy.nav.faq}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
