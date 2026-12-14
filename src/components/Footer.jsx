import { motion } from 'motion/react';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '/projects' },
  { label: 'Contact', href: '#contact' },
  { label: 'Tools', href: '/tools' },
  { label: 'Guestbook', href: '/guestbook' },
  { label: 'Discord', href: '#discord-presence' },
  { label: 'Resume', href: 'https://drive.google.com/file/d/1_FCSqZnWYXUGo0f-O8-pbHPDLKU0K5iQ/view', external: true },
];

const CONNECT_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/rathod-ramraj',
    external: true,
    viewBox: '0 0 496 512',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rathod-ramraj/',
    external: true,
    viewBox: '0 0 448 512',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z',
  },
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/Rathod_Ramraj/',
    external: true,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
  },
  {
    name: 'Email',
    href: 'mailto:rathodramraj.dev@gmail.com',
    external: false,
    viewBox: '0 0 24 24',
    fill: 'none',
    strokeWidth: 2,
    isEmail: true,
  },
  {
    name: 'Discord',
    href: 'https://discord.com/users/1343627759997554708',
    external: true,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/rammm_18_/',
    external: true,
    viewBox: '0 0 448 512',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
  },
  {
    name: 'X',
    href: 'https://x.com/rammm2200',
    external: true,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    strokeWidth: 0,
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
];

export default function Footer({ onNavigate }) {
  const handleNavClick = (e, item) => {
    if (item.external) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(item.href);
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-black border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Ambient Textures */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%), repeating-linear-gradient(0deg, transparent, transparent 100px, rgba(255, 255, 255, 0.03) 100px, rgba(255, 255, 255, 0.03) 101px)',
          }}
        />
      </div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        {/* Top Columns */}
        <div className="pt-16 pb-12 md:pt-20 md:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Get in Touch */}
            <div>
              <h3 className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-6">
                Get in Touch
              </h3>
              <div className="space-y-6">
                <a
                  href="mailto:rathodramraj.dev@gmail.com"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] rounded-lg"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-colors duration-300 shrink-0">
                      <img
                        alt="Rathod Ramraj"
                        loading="lazy"
                        decoding="async"
                        src="/profile.jpg"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="inline-flex items-center gap-2 text-white text-base sm:text-lg font-light break-all">
                        <span>rathodramraj.dev@gmail.com</span>
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="w-5 h-5 shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                        >
                          <path
                            fillRule="evenodd"
                            d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-gradient-to-r from-white/40 via-white/10 to-transparent w-0 group-hover:w-full transition-all duration-500" />
                </a>
                <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs">
                  Open to freelance projects, collaborations, and full-time
                  opportunities.
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-6">
                Navigation
              </h3>
              <ul className="space-y-4">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-2 text-white/60 hover:text-white text-base font-light transition-colors duration-300"
                    >
                      <span className="relative flex items-center">
                        <span className="h-px bg-white/20 group-hover:bg-white w-5 group-hover:w-8 transition-all duration-300" />
                        <span className="absolute right-0 w-0 h-0 border-l-[6px] border-l-transparent border-y-[3px] border-y-transparent border-l-white opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-300" />
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect Apps */}
            <div>
              <h3 className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-6">
                Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                {CONNECT_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    title={item.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.04 * idx, duration: 0.4 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative w-12 h-12 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
                  >
                    <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                    <svg
                      stroke="currentColor"
                      fill={item.fill}
                      strokeWidth={item.strokeWidth}
                      viewBox={item.viewBox}
                      strokeLinecap={item.isEmail ? 'round' : undefined}
                      strokeLinejoin={item.isEmail ? 'round' : undefined}
                      className="w-5 h-5 text-white/40 group-hover:text-white transition-colors duration-300 relative z-10"
                      aria-hidden="true"
                    >
                      {item.isEmail ? (
                        <>
                          <rect width="20" height="16" x="2" y="4" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </>
                      ) : (
                        <path d={item.path} />
                      )}
                    </svg>
                    <span className="hidden sm:block absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-white text-black text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                      {item.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Monumental Watermark */}
        <div className="py-12 md:py-16 relative overflow-visible">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="text-center relative"
          >
            <div className="relative w-full">
              <h2
                className="text-transparent font-[family-name:var(--font-big-shoulders)] tracking-[0.02em] uppercase leading-none mb-4 relative z-10 font-black select-none whitespace-nowrap"
                style={{
                  fontSize: 'clamp(96px, 24vw, 400px)',
                  WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.1)',
                  letterSpacing: '0.05em',
                }}
              >
                RATHOD
                <sup
                  className="align-super ml-1 sm:ml-2 font-light"
                  style={{
                    fontSize: 'clamp(28px, 6.5vw, 110px)',
                    WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)',
                  }}
                >
                  ™
                </sup>
              </h2>
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black via-black/90 to-transparent z-20 pointer-events-none" />
            </div>
            <p className="text-white/30 text-sm font-light tracking-wide relative z-10 mt-8">
              2026 — All rights reserved
            </p>
          </motion.div>
        </div>

        {/* Legal Strip */}
        <div className="border-t border-white/5 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
            <p className="font-light">Designed &amp; Developed by RATHOD</p>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </footer>
  );
}
