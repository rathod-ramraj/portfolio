import { motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import CircularText from './CircularText.jsx';

export default function Hero({ ready = true }) {
  const { scrollToTarget } = useLenis();

  const easeOutExpo = [0.22, 1, 0.36, 1];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-black flex flex-col justify-between overflow-x-clip pb-16 sm:pb-8"
    >
      {/* Top Signature Header */}
      <header className="relative z-20 flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-12 py-6 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={ready ? { opacity: 0.8, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.8, delay: 0.05, ease: easeOutExpo }}
          className="flex justify-center"
        >
          <svg
            width="80"
            height="60"
            viewBox="0 0 100 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <motion.path
              d="M20 60 Q 30 20, 50 40 T 80 30"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.1, delay: 0.1, ease: easeOutExpo }}
            />
            <motion.path
              d="M 45 35 Q 55 45, 65 35"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={ready ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: easeOutExpo }}
            />
          </svg>
        </motion.div>
      </header>

      {/* Center Tagline */}
      <div className="relative z-10 text-center mt-8 sm:mt-4 md:mt-6 px-4">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.75, delay: 0.12, ease: easeOutExpo }}
          className="text-gray-400 text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase font-light mb-4"
        >
          Building Beautiful Experiences Through Code.
        </motion.p>
      </div>

      {/* Main Display Name */}
      <div className="relative z-10 flex items-center justify-center flex-1 min-h-[calc(100vh-240px)] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="relative w-full max-w-[1400px]">
          <h1 className="font-[family-name:var(--font-big-shoulders)] font-black text-center leading-[0.85] relative overflow-hidden">
            <motion.span
              initial={{ opacity: 0, y: 80 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
              transition={{ duration: 0.9, delay: 0.18, ease: easeOutExpo }}
              className="block text-[#e8ff00] text-[clamp(4rem,18vw,16rem)] md:text-[clamp(6rem,20vw,18rem)] lg:text-[clamp(8rem,22vw,20rem)] tracking-tight"
            >
              RATHOD
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 80 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
              transition={{ duration: 0.9, delay: 0.3, ease: easeOutExpo }}
              className="block text-[#e8ff00] text-[clamp(4rem,18vw,16rem)] md:text-[clamp(6rem,20vw,18rem)] lg:text-[clamp(8rem,22vw,20rem)] tracking-tight relative inline-flex items-center justify-center w-full"
            >
              <span className="relative inline-block">RAMRAJ</span>
            </motion.span>
          </h1>
        </div>

        {/* Bottom-Right Circular Work Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.85, delay: 0.48, ease: easeOutExpo }}
          style={{ paddingBottom: '19px' }}
          className="absolute -bottom-12 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 lg:bottom-10 lg:right-12 scale-[0.45] sm:scale-[0.55] md:scale-[0.65] lg:scale-75 origin-bottom-right"
        >
          <CircularText
            text="AVAILABLE*FOR*WORK*"
            spinDuration={8}
            onHover="slowDown"
            className="custom-class"
            onClick={() => scrollToTarget('#contact')}
          />
        </motion.div>
      </div>
    </section>
  );
}
