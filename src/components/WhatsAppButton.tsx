import { MessageCircle } from 'lucide-react';
import type { SiteCopy } from '../i18n/translations';
import { buildWhatsAppUrl } from '../utils/bookingLogic';

interface WhatsAppButtonProps {
  copy: SiteCopy;
}

export function WhatsAppButton({ copy }: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(copy.whatsapp.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.whatsapp.ariaLabel}
      data-testid="whatsapp-sticky-button"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1C1A18] text-white border border-[#332F2B] shadow-[0_8px_24px_rgba(28,26,24,0.16)] transition-all duration-200 hover:bg-[#1E563B] hover:border-[#1E563B] hover:-translate-y-0.5 active:translate-y-0"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
        {copy.whatsapp.floatingLabel}
      </span>
    </a>
  );
}
