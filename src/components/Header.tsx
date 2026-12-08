import { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SiteCopy } from '../i18n/translations';
import type { Language } from '../types/salon';

interface HeaderProps {
  copy: SiteCopy;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; shortLabel: string; nativeLabel: string }[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'as', shortLabel: 'অসমীয়া', nativeLabel: 'Assamese (অসমীয়া)' },
  { code: 'hi', shortLabel: 'हिन्दी', nativeLabel: 'Hindi (हिन्दी)' },
];

export function Header({ copy, language, onLanguageChange, onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#story', label: copy.nav.story },
    { href: '#services', label: copy.nav.services },
    { href: '#gallery', label: copy.nav.gallery },
    { href: '#testimonials', label: copy.nav.testimonials },
    { href: '#faq', label: copy.nav.faq },
  ];

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E6E2DC]'
          : 'bg-[#FAF9F7]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#1C1A18] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75"
        >
          {copy.brandName}
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm text-[#66615B]"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link py-1 hover:text-[#1C1A18] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher (Top Right) + Primary Booking CTA */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <div
            role="group"
            aria-label={copy.nav.languageLabel}
            className="flex items-center bg-[#F2F0EC] border border-[#E6E2DC] rounded-md p-0.5"
          >
            <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-[#66615B]" aria-hidden="true">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {LANGUAGE_OPTIONS.map((opt) => {
              const isActive = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-label={opt.nativeLabel}
                  aria-pressed={isActive}
                  className={`px-2 sm:px-2.5 py-1.5 text-xs font-medium rounded-[4px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1C1A18] shadow-[0_1px_2px_rgba(28,26,24,0.08)]'
                      : 'text-[#66615B] hover:text-[#1C1A18]'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-[0.01em] bg-[#1C1A18] text-white rounded-md transition-all duration-200 hover:bg-[#332F2B] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.nav.bookCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? copy.nav.closeMenuLabel : copy.nav.menuLabel}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#1C1A18] hover:bg-[#F2F0EC] transition-colors shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FAF9F7] border-b border-[#E6E2DC] px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNav(item.href);
                  }}
                  className="py-3 text-base text-[#1C1A18] border-b border-[#E6E2DC]/60 last:border-b-0 hover:text-[#9A7B56] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3 px-5 text-sm font-medium bg-[#1C1A18] text-white rounded-md hover:bg-[#332F2B] transition-colors cursor-pointer"
                >
                  {copy.nav.bookCta}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
