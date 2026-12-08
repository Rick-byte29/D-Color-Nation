import { useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { SALON_IMAGES } from '../data/salonData';
import type { SiteCopy } from '../i18n/translations';

interface HeroSectionProps {
  copy: SiteCopy;
  onBookClick: () => void;
}

export function HeroSection({ copy, onBookClick }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="top" className="pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pb-20 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Dominant Editorial Hero Frame with Looping Salon Video */}
        <div className="relative overflow-hidden rounded-xl border border-[#E6E2DC] bg-[#F2F0EC] min-h-[520px] sm:min-h-[600px] lg:min-h-[640px] flex items-end">
          {/* Ambient Looping Salon Video */}
          {!videoFailed ? (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster={SALON_IMAGES.heroInterior}
              onError={() => setVideoFailed(true)}
              data-testid="hero-salon-video"
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/salon-hero-loop.webm" type="video/webm" />
              <source src="/salon-hero-loop.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src={SALON_IMAGES.heroInterior}
              alt="D' Color Nation minimalist sunlit luxury salon studio"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          {/* Measured Light-Preserving Scrim for Crisp WCAG AA Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#FAF9F7] via-[#FAF9F7]/85 to-[#FAF9F7]/40 sm:bg-gradient-to-r sm:from-[#FAF9F7]/95 sm:via-[#FAF9F7]/72 sm:to-transparent"
          />

          {/* Video Playback Accessibility Toggle */}
          {!videoFailed && (
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? copy.hero.videoPause : copy.hero.videoPlay}
              className="absolute top-5 right-5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF9F7]/85 backdrop-blur-sm border border-[#E6E2DC] text-[#1C1A18] transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
          )}

          {/* Editorial Hero Typography & Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl px-6 pb-8 pt-20 sm:p-12 lg:p-16"
          >
            <p className="text-xs sm:text-sm font-medium text-[#7C6040] tracking-[0.02em] mb-4">
              {copy.hero.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(2.15rem,4.3vw,3.75rem)] font-light leading-[1.1] tracking-[-0.025em] text-[#1C1A18] text-balance">
              {copy.hero.headline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#4B4742] leading-relaxed max-w-xl">
              {copy.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-[#1C1A18] text-white rounded-md transition-all duration-200 hover:bg-[#332F2B] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <a
                href="#services"
                className="editorial-link text-sm font-medium text-[#1C1A18] py-2 whitespace-nowrap shrink-0"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Architectural Studio Strip Below Hero */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#E6E2DC] divide-y md:divide-y-0 md:divide-x divide-[#E6E2DC]">
          <div className="py-5 md:pr-8">
            <p className="text-xs text-[#66615B] mb-1">{copy.hero.hoursLabel}</p>
            <p className="text-sm font-medium text-[#1C1A18] tabular-nums">{copy.hero.hoursValue}</p>
          </div>
          <div className="py-5 md:px-8">
            <p className="text-xs text-[#66615B] mb-1">{copy.hero.locationLabel}</p>
            <p className="text-sm font-medium text-[#1C1A18]">{copy.hero.locationValue}</p>
          </div>
          <div className="py-5 md:pl-8">
            <p className="text-xs text-[#66615B] mb-1">{copy.hero.partnerLabel}</p>
            <p className="text-sm font-medium text-[#1C1A18]">{copy.hero.partnerValue}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
