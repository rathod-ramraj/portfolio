import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import { toolsCategories } from '../data/toolsData.js';
import Footer from './Footer.jsx';

function ToolLogo({ name }) {
  switch (name) {
    case 'vscode':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#007ACC" aria-hidden="true">
          <path d="M18.5 2.5 13 7.8 7.5 3.5 2 7.7v8.6l5.5 4.2 5.5-4.3 5.5 5.3 3.5-1.7V4.2l-3.5-1.7zm0 4.3v10.4l-4.5-3.5 4.5-6.9zM7.5 15.5l-3.5-2.7V11.2l3.5-2.7v7zm1.6-4.5 3.9 3.1-3.9 3V11z" />
        </svg>
      );
    case 'figma':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 2h4v6.67H8A3.33 3.33 0 0 1 8 2z" fill="#F24E1E" />
          <path d="M12 2h4a3.33 3.33 0 0 1 0 6.67H12V2z" fill="#FF7262" />
          <path d="M12 8.67h4a3.33 3.33 0 0 1 0 6.66H12V8.67z" fill="#1ABCFE" />
          <path d="M8 15.33h4V22a3.33 3.33 0 0 1-3.33-3.33A3.33 3.33 0 0 1 8 15.33z" fill="#0ACF83" />
          <path d="M8 8.67h4v6.66H8A3.33 3.33 0 0 1 8 8.67z" fill="#A259FF" />
        </svg>
      );
    case 'postman':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6C37" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 15 6-3-6-3v6z" fill="#FFFFFF" />
        </svg>
      );
    case 'raycast':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF6363" aria-hidden="true">
          <path d="M13.5 2 3 13.5h7.5L9 22l12-12h-7.5L15 2h-1.5z" />
        </svg>
      );
    case 'notion':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 4.5A2.5 2.5 0 0 1 6.5 2H18a2 2 0 0 1 2 2v15.5a2.5 2.5 0 0 1-2.5 2.5H6a2 2 0 0 1-2-2V4.5z"
            fill="#FFFFFF"
          />
          <path
            d="M8.5 7h1.8l4.4 7.2V7H16v10h-1.8L9.8 9.8V17H8.5V7z"
            fill="#000000"
          />
        </svg>
      );
    case 'arc':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF7A50" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c2.76 0 5-2.24 5-5 0-1.38-.56-2.63-1.46-3.54l-1.42 1.42c.56.56.88 1.32.88 2.12 0 1.66-1.34 3-3 3-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8c0 .8-.32 1.56-.88 2.12l1.42 1.42C20.44 14.63 21 13.38 21 12c0-5.52-4.48-10-10-10z" />
        </svg>
      );
    case 'react':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="#61DAFB" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#000000" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M8 8v8l8-9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16 11v5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#38BDF8" aria-hidden="true">
          <path d="M12 6c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.5-1.8 1.03.17 1.76.91 2.58 1.73C15.01 11.78 16.63 13.4 20 13.4c3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.5 1.8-1.03-.17-1.76-.91-2.58-1.73C16.99 7.62 15.37 6 12 6zm-8 7.4c-3 0-4.8 1.5-5.4 4.5 1.2-1.5 2.7-2.1 4.5-1.8 1.03.17 1.76.91 2.58 1.73C6.99 19.18 8.63 20.8 12 20.8c3 0 4.8-1.5 5.4-4.5-1.2 1.5-2.7 2.1-4.5 1.8-1.03-.17-1.76-.91-2.58-1.73C9.01 15.02 7.37 13.4 4 13.4z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#68A063" aria-hidden="true">
          <path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2zm0 2.2 6.5 3.8v7.6L12 19.4 5.5 15.6V8L12 4.2z" />
        </svg>
      );
    case 'github':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#47A248" aria-hidden="true">
          <path d="M12 1.5C12 1.5 6 7 6 13.5c0 4 3 7.5 6 9 3-1.5 6-5 6-9 0-6.5-6-12-6-12zm-.5 18.5v-8c0-1.5.5-2.5.5-2.5s.5 1 .5 2.5v8c-1 .5-1 0-1 0z" />
        </svg>
      );
    case 'postgres':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#336791" aria-hidden="true">
          <path d="M12 2C7.58 2 4 5.58 4 10c0 3.2 1.88 5.96 4.58 7.27V21l3.42-2h.58c4.42 0 8-3.58 8-8s-3.58-9-8-9zm-1 12H9v-4h2v4zm4 0h-2v-4h2v4z" />
        </svg>
      );
    case 'vite':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21.5 4.5 12.5 21 3.5 4.5l8.5 2.5 9.5-2.5z" fill="#646CFF" />
          <path d="m14 3-8 9h5l-2 8 8-10h-5l2-7z" fill="#FFD62E" />
        </svg>
      );
    case 'python':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.8 2c-3.1 0-4.8 1.4-4.8 3.8v2.2h5v1H5c-2.4 0-4.2 1.6-4.2 4.4 0 2.8 1.8 4.6 4.2 4.6h2.2v-2.2c0-1.6 1.4-2.8 3-2.8h4.8c1.6 0 2.8-1.2 2.8-2.8V6.2C17.8 3.8 16 2 11.8 2zm-1.8 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1z"
            fill="#3776AB"
          />
          <path
            d="M12.2 22c3.1 0 4.8-1.4 4.8-3.8V16h-5v-1h7c2.4 0 4.2-1.6 4.2-4.4 0-2.8-1.8-4.6-4.2-4.6h-2.2v2.2c0 1.6-1.4 2.8-3 2.8H9c-1.6 0-2.8 1.2-2.8 2.8v3.6c0 2.4 1.8 4.2 6 4.2zm1.8-2c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'gemini':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2C12 7.52 7.52 12 2 12c5.52 0 10 4.48 10 10 0-5.52 4.48-10 10-10-5.52 0-10-4.48-10-10z"
            fill="url(#geminiGradient)"
          />
          <defs>
            <linearGradient id="geminiGradient" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4E82EE" />
              <stop offset="1" stopColor="#9B72CF" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'claude':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#D97706" aria-hidden="true">
          <path d="M12 2a1 1 0 0 1 1 1v6.2l4.4-4.4a1 1 0 0 1 1.4 1.4L14.4 11H21a1 1 0 0 1 0 2h-6.6l4.4 4.4a1 1 0 0 1-1.4 1.4L13 14.4V21a1 1 0 0 1-2 0v-6.6l-4.4 4.4a1 1 0 0 1-1.4-1.4L9.6 13H3a1 1 0 0 1 0-2h6.6L5.2 6.6a1 1 0 0 1 1.4-1.4L11 9.6V3a1 1 0 0 1 1-1z" />
        </svg>
      );
    case 'chatgpt':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#10A37F" aria-hidden="true">
          <path d="M20.5 9.5a5 5 0 0 0-.4-3.5 5.1 5.1 0 0 0-4.2-2.5 5 5 0 0 0-3.9 1.8 5 5 0 0 0-5.5 1.5 5.1 5.1 0 0 0-1 4.5 5 5 0 0 0-2.3 3.6 5.1 5.1 0 0 0 1.2 4.4 5 5 0 0 0 3.9 1.8 5 5 0 0 0 5.5-1.5 5.1 5.1 0 0 0 1-4.5 5 5 0 0 0 2.3-3.6 5.1 5.1 0 0 0-1.2-4.4z" />
        </svg>
      );
    case 'cursor':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 3 7 17 2.5-6.5L19 11 3 3Z" fill="#A855F7" fillOpacity="0.2" />
          <path d="m13 13 6 6" />
        </svg>
      );
    case 'v0':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m4 6 5 12 5-12" />
          <circle cx="17.5" cy="12" r="3.5" />
        </svg>
      );
    case 'copilot':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#5865F2" aria-hidden="true">
          <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 1.8 6.6 4.5 8.4V18c0-.6.4-1 1-1h9c.6 0 1 .4 1 1v2.4c2.7-1.8 4.5-4.9 4.5-8.4 0-5.5-4.5-10-10-10zm-3 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
        </svg>
      );
    case 'apple':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#E5E7EB" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.99.6-2.63 1.35-.57.65-1.06 1.72-.93 2.74 1.01.08 2.03-.5 2.64-1.24" />
        </svg>
      );
    case 'monitor':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6" />
        </svg>
      );
    case 'mouse':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="3" width="12" height="18" rx="6" />
          <line x1="12" y1="7" x2="12" y2="11" />
        </svg>
      );
    case 'headphones':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      );
    case 'desk':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="6" width="18" height="3" rx="1" />
          <path d="M6 9v11M18 9v11" />
          <line x1="6" y1="14" x2="18" y2="14" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="8" x2="12" y2="12" />
        </svg>
      );
  }
}

export default function ToolsPage({ onNavigate }) {
  const { scrollToTarget } = useLenis();

  useEffect(() => {
    scrollToTarget(0, { immediate: true });
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [scrollToTarget]);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#e8ff00] selection:text-black">
      {/* Top Signature Header (keeps clear of fixed ⌘ and Menu buttons) */}
      <header className="relative z-20 flex justify-center items-start px-4 sm:px-6 md:px-8 lg:px-12 py-6 md:py-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (onNavigate) onNavigate('/');
          }}
          aria-label="Back to home"
          className="opacity-70 hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] rounded-lg"
        >
          <svg
            width="80"
            height="60"
            viewBox="0 0 100 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 60 Q 30 20, 50 40 T 80 30"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 45 35 Q 55 45, 65 35"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </header>

      {/* Editorial Content Canvas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 pt-4 sm:pt-8 md:pt-12 pb-28 md:pb-36">
        {/* Editorial Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 sm:mb-16 md:mb-20"
        >
          <div className="mb-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('/');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs uppercase tracking-wider text-white/70 hover:text-white hover:border-white/30 transition-all font-mono focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Home
            </a>
          </div>

          <p className="text-gray-500 text-xs sm:text-sm font-mono tracking-[0.25em] uppercase font-medium mb-3 sm:mb-4">
            STACK &amp; SETUP
          </p>

          <h1 className="text-white text-7xl sm:text-8xl md:text-9xl lg:text-10xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-none font-black mb-4 sm:mb-6">
            TOOLS<span className="text-[#FF0000]">.</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl font-light max-w-2xl leading-relaxed">
            A curated collection of software, development environments, and hardware that power my creative and engineering workflow.
          </p>
        </motion.div>

        {/* Category Sections */}
        <div className="space-y-16 sm:space-y-20 md:space-y-24">
          {toolsCategories.map((category) => (
            <section key={category.id} className="relative">
              {/* Category Header: Title on left, thin divider, tool count on right */}
              <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
                <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-[family-name:var(--font-big-shoulders)] tracking-wide uppercase font-black shrink-0">
                  {category.title}
                </h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-px bg-white/10 flex-1"
                />
                <span className="text-gray-500 text-xs sm:text-sm font-mono shrink-0">
                  {category.tools.length} Tools
                </span>
              </div>

              {/* Responsive 3-Column Grid: Desktop 3 cols, Tablet 2 cols, Mobile 1 col */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 items-stretch">
                {category.tools.map((tool, toolIdx) => (
                  <motion.article
                    key={tool.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.03 * (toolIdx % 6),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="group relative bg-[#0c0c0c] hover:bg-[#121212] border border-white/10 hover:border-white/25 rounded-2xl p-5 sm:p-6 transition-colors duration-300 flex flex-col justify-between h-full overflow-hidden"
                  >
                    <div className="flex items-start gap-4">
                      {/* Small colored icon inside a rounded square on the left */}
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white/20 transition-colors">
                        <div className="group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
                          <ToolLogo name={tool.logo} />
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="flex-1 min-w-0">
                        {/* Name on left, Category label in subtle uppercase grey on right */}
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-white text-base sm:text-lg font-semibold truncate group-hover:text-white transition-colors">
                            {tool.name}
                          </h3>
                          <span className="text-gray-500 text-[10px] sm:text-xs font-mono uppercase tracking-wider shrink-0">
                            {tool.category}
                          </span>
                        </div>

                        {/* Short description in muted grey below name */}
                        <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mt-1.5 line-clamp-2">
                          {tool.description}
                        </p>
                      </div>
                    </div>

                    {/* Subtle hover bottom sheen matching reference Tools page */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e8ff00]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    />
                  </motion.article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
