import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import Magnetic from './Magnetic.jsx';

const DRAWER_SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/rathod-ramraj' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rathod-ramraj/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/Rathod_Ramraj/' },
  { label: 'Discord', href: 'https://discord.com/users/1343627759997554708' },
  { label: 'Instagram', href: 'https://www.instagram.com/rammm_18_/' },
  { label: 'X', href: 'https://x.com/rammm2200' },
  { label: 'Email', href: 'mailto:rathodramraj.dev@gmail.com' },
];

export default function Navbar({ links, onNavigate, onOpenCommandPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 100);
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      stopScroll();
    } else {
      startScroll();
    }
  }, [open, stopScroll, startScroll]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    startScroll();
    setTimeout(() => {
      onNavigate(href);
    }, 80);
  };

  const openCommandPalette = () => {
    if (onOpenCommandPalette) {
      onOpenCommandPalette();
      return;
    }
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const navItems = [
    ...links.map((item) =>
      item.href === '#projects' ? { ...item, href: '/projects' } : item
    ),
    { label: 'Guestbook', href: '/guestbook' },
    { label: 'Contact', href: '#contact' },
    { label: 'Resume', href: 'https://drive.google.com/file/d/1_FCSqZnWYXUGo0f-O8-pbHPDLKU0K5iQ/view', external: true },
  ];

  return (
    <>
      {/* Fixed Command Palette Trigger */}
      <div className="fixed top-7 md:top-10 left-4 sm:left-8 md:left-[4rem] z-50">
        <Magnetic padding={60} magnetStrength={3}>
          <button
            type="button"
            onClick={openCommandPalette}
            style={{ touchAction: 'manipulation' }}
            className="relative flex items-center justify-center w-11 h-11 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] rounded-full"
            aria-label="Open command palette"
            title="Search & Navigate (⌘K)"
          >
            <motion.span
              animate={{
                color: scrolled ? '#6b7280' : '#ffffff',
              }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-2xl font-medium select-none"
            >
              ⌘
            </motion.span>
          </button>
        </Magnetic>
      </div>

      {/* Fixed Hamburger Menu Button */}
      <div className="fixed top-6 md:top-8 right-4 sm:right-6 md:right-8 lg:right-12 z-50">
        <Magnetic padding={100} magnetStrength={2}>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex flex-col items-center justify-center gap-[6px] group cursor-pointer relative p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] rounded-full"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="portfolio-navigation-drawer"
          >
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: scrolled ? 1 : 0,
                scale: scrolled ? 1 : 0.8,
              }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute bg-white rounded-full -z-10 shadow-lg"
              style={{
                width: '64px',
                height: '64px',
                top: '50%',
                left: '50%',
                marginTop: '-32px',
                marginLeft: '-32px',
                pointerEvents: 'none',
              }}
            />
            <motion.span
              animate={{
                backgroundColor: scrolled ? '#6b7280' : '#ffffff',
              }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="h-[2px] w-8 relative z-10 transition-all group-hover:w-10"
            />
            <motion.span
              animate={{
                backgroundColor: scrolled ? '#6b7280' : '#ffffff',
              }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="h-[2px] w-8 relative z-10 transition-all group-hover:w-10"
            />
          </button>
        </Magnetic>
      </div>

      {/* Slide-in Drawer Navigation */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[55]"
              aria-hidden="true"
            />

            <motion.aside
              id="portfolio-navigation-drawer"
              key="nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed top-0 right-0 h-screen w-full md:w-[600px] bg-[#1a1a1a] z-[60] overflow-y-auto shadow-2xl"
            >
              <div className="min-h-full flex flex-col justify-between p-8 sm:p-10 md:p-14">
                {/* Close button row */}
                <div className="flex justify-end mb-8" style={{ justifyContent: 'flex-end' }}>
                  <motion.button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{
                      delay: 0.2,
                      type: 'spring',
                      stiffness: 300,
                      damping: 24,
                    }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white flex items-center justify-center cursor-pointer transition-colors shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </motion.button>
                </div>

                {/* Primary Navigation Links */}
                <div className="my-auto py-4">
                  <p className="text-xs font-mono tracking-[0.25em] uppercase text-white/40 mb-6 border-b border-white/10 pb-3">
                    Navigation
                  </p>
                  <nav className="flex flex-col space-y-2 sm:space-y-3">
                    {navItems.map((link, idx) => (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{
                          delay: 0.1 + idx * 0.08,
                          type: 'spring',
                          stiffness: 300,
                          damping: 24,
                        }}
                      >
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="inline-flex items-baseline gap-4 text-4xl sm:text-5xl md:text-6xl font-light text-white hover:text-[#e8ff00] transition-colors tracking-tight py-1"
                          >
                            <span>{link.label}</span>
                            <span className="text-sm font-mono text-white/30">
                              ↗
                            </span>
                          </a>
                        ) : (
                          <a
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="inline-block text-4xl sm:text-5xl md:text-6xl font-light text-white hover:text-[#e8ff00] transition-colors tracking-tight py-1"
                          >
                            {link.label}
                          </a>
                        )}
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Bottom Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="pt-8 mt-8 border-t border-white/10"
                >
                  <p className="text-xs font-mono tracking-[0.25em] uppercase text-white/40 mb-4">
                    Socials
                  </p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2.5" style={{ gap: '0.625rem 1.25rem' }}>
                    {DRAWER_SOCIALS.map((soc, idx) => (
                      <motion.a
                        key={soc.label}
                        href={soc.href}
                        target={soc.href.startsWith('http') ? '_blank' : undefined}
                        rel={
                          soc.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 + idx * 0.04 }}
                        className="text-sm text-white/70 hover:text-[#e8ff00] transition-colors"
                      >
                        {soc.label}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
