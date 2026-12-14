import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const GREETINGS = [
  '• hello',
  '• नमस्ते',
  '• Bonjour',
  '• Hola',
  '• こんにちは',
  '• Ciao',
  '• Olá',
];

export default function Preloader({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsVisible(false);
      if (onFinish) onFinish();
      return undefined;
    }

    if (index < GREETINGS.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 240);
      return () => clearTimeout(timer);
    }

    const doneTimer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, 380);
    return () => clearTimeout(doneTimer);
  }, [index, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black px-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={GREETINGS[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal font-[family-name:var(--font-cedarville)] tracking-wide select-none"
            >
              {GREETINGS[index]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
