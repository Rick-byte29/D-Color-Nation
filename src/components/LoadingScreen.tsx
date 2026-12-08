import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface LoadingScreenProps {
  brandName: string;
  tagline: string;
  onComplete: () => void;
}

export function LoadingScreen({ brandName, tagline, onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-loader"
          data-testid="loading-screen"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF9F7] px-6 text-[#1C1A18]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#1C1A18]">
              {brandName}
            </span>
            <p className="mt-3 text-xs sm:text-sm text-[#66615B] tracking-[0.04em]">
              {tagline}
            </p>
            <div className="mt-8 h-px w-44 overflow-hidden bg-[#E6E2DC]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-[#1C1A18]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
