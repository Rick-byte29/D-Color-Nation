import { useCallback, useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { BrandsMarqueeSection } from './components/BrandsMarqueeSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { ServicesSection } from './components/ServicesSection';
import { StorySection } from './components/StorySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SERVICES } from './data/salonData';
import { TRANSLATIONS } from './i18n/translations';
import { testFirestoreConnection } from './lib/firebase';
import type { Language, ServiceItem } from './types/salon';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    SERVICES[2]?.id ?? SERVICES[0].id,
  ]);
  const [loaderDone, setLoaderDone] = useState<boolean>(false);

  const copy = TRANSLATIONS[language];

  // Sync HTML lang attribute for Assamese/Hindi typography and screen readers
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Verify live Firestore connectivity on startup
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (service: ServiceItem) => {
      setSelectedServiceIds((prev) =>
        prev.includes(service.id) ? prev : [...prev, service.id]
      );
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <ErrorBoundary>
      <div
        className="min-h-screen bg-[#FAF9F7] text-[#1C1A18] overflow-x-clip"
        data-ready={loaderDone ? 'true' : 'false'}
      >
        <LoadingScreen
          brandName={copy.brandName}
          tagline={copy.loaderTagline}
          onComplete={handleLoaderComplete}
        />

        <Header
          copy={copy}
          language={language}
          onLanguageChange={setLanguage}
          onBookClick={scrollToBooking}
        />

        <main>
          <HeroSection copy={copy} onBookClick={scrollToBooking} />
          <StorySection copy={copy} />
          <ServicesSection
            copy={copy}
            language={language}
            selectedServiceIds={selectedServiceIds}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
          <BrandsMarqueeSection copy={copy} language={language} />
          <GallerySection copy={copy} language={language} />
          <BookingSection
            copy={copy}
            language={language}
            selectedServiceIds={selectedServiceIds}
            onServiceIdsChange={setSelectedServiceIds}
          />
          <TestimonialsSection copy={copy} language={language} />
          <FaqSection copy={copy} language={language} />
        </main>

        <Footer copy={copy} onBookClick={scrollToBooking} />
        <WhatsAppButton copy={copy} />
      </div>
    </ErrorBoundary>
  );
}
