import { AnimatePresence, motion } from 'motion/react';

export default function CurtainTransition({
  routeKey,
  onCurtainEntered,
  children,
}) {
  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={() => {
        if (onCurtainEntered) onCurtainEntered();
      }}
    >
      <motion.div key={routeKey} className="relative">
        {/* Top split curtain */}
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 w-full h-1/2 bg-black z-[90] pointer-events-none"
          style={{ transformOrigin: 'top' }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
        />

        {/* Bottom split curtain */}
        <motion.div
          aria-hidden="true"
          className="fixed bottom-0 left-0 w-full h-1/2 bg-black z-[90] pointer-events-none"
          style={{ transformOrigin: 'bottom' }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.72, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        />

        {children}
      </motion.div>
    </AnimatePresence>
  );
}
