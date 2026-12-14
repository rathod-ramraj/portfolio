import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import { SHOW_CLIENT_REVIEWS } from './Testimonials.jsx';

function MenuIcon({ name }) {
  const common = {
    className: 'size-4 shrink-0',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'home':
      return (
        <svg {...common}>
          <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1V9.5Z" />
        </svg>
      );
    case 'user':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...common}>
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        </svg>
      );
    case 'wrench':
      return (
        <svg {...common}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
    case 'message':
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z" />
        </svg>
      );
    case 'code':
      return (
        <svg {...common}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...common}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'file':
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case 'github':
      return (
        <svg {...common}>
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'twitter':
      return (
        <svg {...common}>
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <rect width="20" height="20" x="2" y="2" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );
  }
}

const PAGES = [
  { id: 'home', label: 'Home', keywords: 'landing top index', href: '/', icon: 'home' },
  { id: 'about', label: 'About', keywords: 'bio story portrait resume', href: '#about', icon: 'user' },
  { id: 'projects', label: 'Projects', keywords: 'work archive builds portfolio', href: '/projects', icon: 'briefcase' },
  { id: 'selected-works', label: 'Selected Works', keywords: 'featured builds home', href: '#projects', icon: 'briefcase' },
  { id: 'experience', label: 'Experience', keywords: 'internships roles gdgc career', href: '#experience', icon: 'layers' },
  ...(SHOW_CLIENT_REVIEWS
    ? [{ id: 'reviews', label: 'Client Reviews', keywords: 'testimonials feedback', href: '#reviews', icon: 'sparkles' }]
    : []),
  { id: 'tools', label: 'Tools', keywords: 'stack setup software hardware', href: '/tools', icon: 'wrench' },
  { id: 'guestbook', label: 'Guestbook', keywords: 'sign community wall notes messages', href: '/guestbook', icon: 'message' },
  { id: 'discord', label: 'Discord Activity', keywords: 'presence spotify lanyard', href: '#discord-presence', icon: 'message' },
  { id: 'leetcode', label: 'LeetCode Stats', keywords: 'coding problems algorithms', href: '#leetcode', icon: 'code' },
  { id: 'contact', label: 'Links & Contact', keywords: 'footer email social connect', href: '#contact', icon: 'link' },
];

const CONNECT_ITEMS = [
  { id: 'github', label: 'GitHub', keywords: 'code repos @rathod-ramraj', href: 'https://github.com/rathod-ramraj', external: true, icon: 'github' },
  { id: 'linkedin', label: 'LinkedIn', keywords: 'professional network', href: 'https://www.linkedin.com/in/rathod-ramraj/', external: true, icon: 'linkedin' },
  { id: 'leetcode-ext', label: 'LeetCode Profile', keywords: 'coding profile', href: 'https://leetcode.com/u/Rathod_Ramraj/', external: true, icon: 'code' },
  { id: 'email', label: 'Email', keywords: 'rathodramraj.dev@gmail.com', href: 'mailto:rathodramraj.dev@gmail.com', external: true, icon: 'mail' },
  { id: 'discord-ext', label: 'Discord', keywords: 'community profile', href: 'https://discord.com/users/1343627759997554708', external: true, icon: 'message' },
  { id: 'instagram', label: 'Instagram', keywords: '@rammm_18_', href: 'https://www.instagram.com/rammm_18_/', external: true, icon: 'instagram' },
  { id: 'x', label: 'X (Twitter)', keywords: '@rammm2200', href: 'https://x.com/rammm2200', external: true, icon: 'twitter' },
  { id: 'resume', label: 'Resume', keywords: 'cv download pdf', href: 'https://drive.google.com/file/d/1_FCSqZnWYXUGo0f-O8-pbHPDLKU0K5iQ/view', external: true, icon: 'file' },
];

export default function CommandPalette({
  open: controlledOpen,
  onOpenChange,
  onNavigate,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (controlledOpen === undefined) {
      setInternalOpen(resolved);
    }
    if (onOpenChange) {
      onOpenChange(resolved);
    }
  };

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    const togglePalette = () => {
      if (controlledOpen !== undefined) {
        onOpenChange?.(!controlledOpen);
      } else {
        setInternalOpen((prev) => !prev);
      }
    };
    const openPalette = () => {
      if (controlledOpen !== undefined) {
        onOpenChange?.(true);
      } else {
        setInternalOpen(true);
      }
    };
    const closePalette = () => {
      if (controlledOpen !== undefined) {
        onOpenChange?.(false);
      } else {
        setInternalOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        togglePalette();
      } else if (e.key === 'Escape') {
        closePalette();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', openPalette);
    document.addEventListener('open-command-palette', openPalette);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', openPalette);
      document.removeEventListener('open-command-palette', openPalette);
    };
  }, [controlledOpen, onOpenChange]);

  useEffect(() => {
    const allowDialogWheel = (e) => {
      if (e.target.closest('[data-slot="dialog-content"]')) {
        e.stopPropagation();
      }
    };

    if (open) {
      stopScroll();
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.addEventListener('wheel', allowDialogWheel, {
        capture: true,
        passive: false,
      });
      setQuery('');
      setSelectedIdx(0);
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => {
        clearTimeout(t);
        document.removeEventListener('wheel', allowDialogWheel, {
          capture: true,
        });
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        startScroll();
      };
    }

    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    startScroll();
    return undefined;
  }, [open, stopScroll, startScroll]);

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PAGES;
    return PAGES.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredConnect = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CONNECT_ITEMS;
    return CONNECT_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [query]);

  const flatItems = useMemo(
    () => [...filteredPages, ...filteredConnect],
    [filteredPages, filteredConnect]
  );

  useEffect(() => {
    if (selectedIdx >= flatItems.length) {
      setSelectedIdx(Math.max(0, flatItems.length - 1));
    }
  }, [flatItems.length, selectedIdx]);

  useEffect(() => {
    const el = itemRefs.current[selectedIdx];
    if (el && open) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIdx, open]);

  const executeItem = (item) => {
    if (!item) return;
    setOpen(false);
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    startScroll();
    if (item.external) {
      if (item.href.startsWith('mailto:')) {
        window.location.href = item.href;
      } else {
        window.open(item.href, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    if (onNavigate) {
      setTimeout(() => onNavigate(item.href), 40);
    }
  };

  const handleInputKeyDown = (e) => {
    if (flatItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(flatItems[selectedIdx]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmdk-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90]"
        >
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full items-start justify-center px-4 pt-20 sm:pt-28 pointer-events-none">
            <motion.div
              key="cmdk-dialog"
              data-slot="dialog-content"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ pointerEvents: 'auto' }}
              className="pointer-events-auto w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-lg shadow-2xl overflow-hidden text-white"
            >
              {/* Command Input Header matching debpriyo.is-a.dev */}
              <div
                data-slot="command-input-wrapper"
                className="flex h-12 items-center gap-2 border-b border-white/10 px-3"
              >
                <svg
                  className="size-4 shrink-0 text-white/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                  />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIdx(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Where do you want to go?"
                  className="flex h-12 w-full bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
              </div>

              {/* Scrollable Command List matching debpriyo.is-a.dev */}
              <div
                data-slot="command-list"
                data-lenis-prevent
                style={{
                  maxHeight: '300px',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  overscrollBehavior: 'contain',
                  WebkitOverflowScrolling: 'touch',
                }}
                className="max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto p-1"
              >
                {flatItems.length === 0 ? (
                  <div className="py-6 text-center text-sm text-white/40">
                    No results found.
                  </div>
                ) : (
                  <>
                    {filteredPages.length > 0 && (
                      <div className="overflow-hidden p-1">
                        <div className="px-2 py-1.5 text-xs font-medium text-white/40">
                          Pages
                        </div>
                        <div className="space-y-0.5">
                          {filteredPages.map((item) => {
                            const globalIndex = flatItems.findIndex(
                              (f) => f.id === item.id
                            );
                            const isActive = globalIndex === selectedIdx;
                            return (
                              <button
                                key={item.id}
                                ref={(el) => {
                                  itemRefs.current[globalIndex] = el;
                                }}
                                type="button"
                                onMouseEnter={() => setSelectedIdx(globalIndex)}
                                onClick={() => executeItem(item)}
                                className={`w-full relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2.5 text-sm outline-none select-none transition-colors ${
                                  isActive
                                    ? 'bg-white/10 text-white'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                <MenuIcon name={item.icon} />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {filteredPages.length > 0 && filteredConnect.length > 0 && (
                      <div className="bg-white/10 -mx-1 h-px my-1" />
                    )}

                    {filteredConnect.length > 0 && (
                      <div className="overflow-hidden p-1">
                        <div className="px-2 py-1.5 text-xs font-medium text-white/40">
                          Connect
                        </div>
                        <div className="space-y-0.5">
                          {filteredConnect.map((item) => {
                            const globalIndex = flatItems.findIndex(
                              (f) => f.id === item.id
                            );
                            const isActive = globalIndex === selectedIdx;
                            return (
                              <button
                                key={item.id}
                                ref={(el) => {
                                  itemRefs.current[globalIndex] = el;
                                }}
                                type="button"
                                onMouseEnter={() => setSelectedIdx(globalIndex)}
                                onClick={() => executeItem(item)}
                                className={`w-full relative flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2.5 text-sm outline-none select-none transition-colors ${
                                  isActive
                                    ? 'bg-white/10 text-white'
                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                <MenuIcon name={item.icon} />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
