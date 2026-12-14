import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import Footer from './Footer.jsx';

const GUESTBOOK_DATA_URL = '/guestbook.json';
const STORAGE_KEY = 'rathod_guestbook_user_entries_v1';
const LEGACY_STORAGE_KEY = 'rathod_guestbook_entries_v1';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgayakqp';

const BORDER_GLOW_PALETTE = [
  'via-violet-500/20',
  'via-blue-500/20',
  'via-emerald-500/20',
  'via-amber-500/20',
  'via-rose-500/20',
  'via-indigo-500/20',
  'via-fuchsia-500/20',
  'via-sky-500/20',
];

const AVATAR_BG_PALETTE = [
  'from-violet-500/25 to-purple-600/10',
  'from-blue-500/25 to-cyan-500/10',
  'from-emerald-500/25 to-teal-500/10',
  'from-amber-500/25 to-orange-500/10',
  'from-rose-500/25 to-pink-500/10',
  'from-indigo-500/25 to-blue-500/10',
  'from-fuchsia-500/25 to-purple-500/10',
  'from-sky-500/25 to-blue-400/10',
];

const AVATAR_TEXT_PALETTE = [
  'text-violet-400',
  'text-blue-400',
  'text-emerald-400',
  'text-amber-400',
  'text-rose-400',
  'text-indigo-400',
  'text-fuchsia-400',
  'text-sky-400',
];

function hashName(name, list) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return list[Math.abs(hash) % list.length];
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}

function normalizeEntries(list, prefix = 'gb') {
  if (!Array.isArray(list)) return [];
  return list
    .filter((item) => item && item.name && item.message)
    .map((item, idx) => ({
      id: item.id || `${prefix}-${idx}-${String(item.name).slice(0, 12)}`,
      name: String(item.name).trim(),
      message: String(item.message).trim(),
      created_at: item.created_at || null,
    }));
}

function readLocalUserEntries() {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return normalizeEntries(JSON.parse(saved), 'note');
    }
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed)) {
        return normalizeEntries(
          parsed.filter((item) => String(item?.id || '').startsWith('note-')),
          'note'
        );
      }
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function entryFingerprint(entry) {
  return `${entry.name.toLowerCase()}::${entry.message.toLowerCase()}`;
}

function formatEntryDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function GuestbookPage({ onNavigate }) {
  const { scrollToTarget } = useLenis();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    scrollToTarget(0, { immediate: true });
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [scrollToTarget]);

  useEffect(() => {
    let active = true;

    async function loadEntries() {
      let jsonEntries = [];
      try {
        const res = await fetch(GUESTBOOK_DATA_URL, { cache: 'no-store' });
        if (res.ok) {
          jsonEntries = normalizeEntries(await res.json(), 'gb');
        }
      } catch {
        // fallback cleanly to local entries if offline
      }

      if (!active) return;

      const localEntries = readLocalUserEntries();
      const seenIds = new Set(jsonEntries.map((item) => item.id));
      const seenFingerprints = new Set(jsonEntries.map(entryFingerprint));
      const uniqueLocal = localEntries.filter(
        (item) =>
          !seenIds.has(item.id) && !seenFingerprints.has(entryFingerprint(item))
      );

      setMessages([...uniqueLocal, ...jsonEntries]);
      setLoading(false);
    }

    loadEntries();

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage || submitting) return;

    setSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit guestbook entry');
      }

      const entry = {
        id: `note-${Date.now()}`,
        name: trimmedName,
        message: trimmedMessage,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [entry, ...prev]);
      try {
        const existingLocal = readLocalUserEntries();
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify([entry, ...existingLocal])
        );
      } catch {
        // ignore storage quota errors
      }
      setName('');
      setMessage('');
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="relative min-h-screen overflow-hidden bg-black text-white selection:bg-[#e8ff00] selection:text-black"
    >
      <section className="relative min-h-screen bg-black overflow-hidden">
        {/* Top Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-radial-[ellipse_at_center] from-white/[0.015] via-transparent to-transparent opacity-100"
        />

        {/* Editorial Hero Header */}
        <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 pt-32 pb-10 md:pt-40 md:pb-14">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <p className="text-white/40 text-xs font-light tracking-[0.4em] uppercase">
                  Community Wall
                </p>
              </div>

              <h1 className="text-white text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-[0.85] font-black">
                Guestbook<span className="text-[#FF0000]">.</span>
              </h1>

              <p className="text-white/50 text-lg sm:text-xl font-light leading-relaxed max-w-2xl">
                Leave your mark — a thought, a kind word, or just a hello. Every
                note here is a small piece of someone&apos;s visit, pinned
                forever.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Notes Count Divider */}
        <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 pb-10 md:pb-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-5"
            >
              <div className="flex-1 h-px bg-gradient-to-r from-white/[0.08] to-transparent" />
              <p className="text-white/20 text-[11px] font-light tracking-[0.3em] uppercase">
                {loading ? 'Loading' : `${messages.length} notes pinned`}
              </p>
              <div className="flex-1 h-px bg-gradient-to-l from-white/[0.08] to-transparent" />
            </motion.div>
          </div>
        </div>

        {/* Masonry Wall Grid */}
        <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 pb-28">
          <div className="max-w-6xl mx-auto">
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {/* Sign Form Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
                className="break-inside-avoid"
              >
                <form
                  action={FORMSPREE_ENDPOINT}
                  method="POST"
                  onSubmit={handleSubmit}
                >
                  <div className="relative rounded-2xl bg-white/[0.03] border border-white/[0.1] hover:border-white/[0.16] transition-all duration-500 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-white/60"
                              aria-hidden="true"
                            >
                              <path d="M12 20h9" />
                              <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-white/80 text-sm font-medium tracking-wide">
                              Leave a note
                            </p>
                            <p className="text-white/30 text-[11px] font-light mt-0.5">
                              Your words stay here forever
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Fields */}
                      <div className="space-y-3">
                        <input
                          type="text"
                          name="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          maxLength={50}
                          className="w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-white text-sm font-light placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all duration-300"
                        />
                        <textarea
                          name="message"
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Write something kind..."
                          maxLength={280}
                          rows={3}
                          className="w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-white text-sm font-light placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all duration-300 resize-none"
                        />
                      </div>

                      {/* Submit Footer */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex-1">
                          <AnimatePresence mode="wait">
                            {status === 'success' ? (
                              <motion.p
                                key="success"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="text-amber-400/80 text-xs font-light"
                              >
                                Note pinned to the wall
                              </motion.p>
                            ) : status === 'error' ? (
                              <motion.p
                                key="error"
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="text-rose-400/80 text-xs font-light"
                              >
                                Something went wrong — try again
                              </motion.p>
                            ) : (
                              <motion.p
                                key="count"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-white/15 text-[11px] font-light tabular-nums"
                              >
                                {message.length}/280
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>

                        <motion.button
                          type="submit"
                          disabled={submitting || !name.trim() || !message.trim()}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="h-10 px-5 rounded-xl bg-white text-black text-[13px] font-medium flex items-center gap-2 hover:bg-white/90 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-300 shrink-0 cursor-pointer"
                        >
                          {submitting ? (
                            <motion.div
                              className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full"
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                            />
                          ) : (
                            <>
                              <span>Sign</span>
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                              >
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                              </svg>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </form>
              </motion.div>

              {/* Loading Skeletons */}
              {loading &&
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={`skeleton-${i}`} className="break-inside-avoid">
                    <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-6 animate-pulse">
                      <div className="w-6 h-4 bg-white/[0.04] rounded mb-4" />
                      <div className="space-y-2 mb-6">
                        <div className="h-3 bg-white/[0.04] rounded w-full" />
                        <div className="h-3 bg-white/[0.04] rounded w-4/5" />
                        <div className="h-3 bg-white/[0.04] rounded w-3/5" />
                      </div>
                      <div className="h-px bg-white/[0.03] mb-4" />
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/[0.04]" />
                        <div className="h-3 bg-white/[0.04] rounded w-24" />
                      </div>
                    </div>
                  </div>
                ))}

              {/* Empty state */}
              {!loading && messages.length === 0 && (
                <div className="break-inside-avoid col-span-full">
                  <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-8 text-center">
                    <p className="text-white/30 text-sm font-light">
                      No messages yet — be the first to leave a note.
                    </p>
                  </div>
                </div>
              )}

              {/* Signed Note Cards */}
              {!loading &&
                messages.map((entry, idx) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.5,
                      delay: 0.04 * (idx % 9),
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="break-inside-avoid group"
                  >
                    <div className="relative rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-700 overflow-hidden">
                      <div
                        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${hashName(
                          entry.name,
                          BORDER_GLOW_PALETTE
                        )} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                      />

                      <div className="p-6">
                        <div className="mb-3">
                          <svg
                            width="24"
                            height="18"
                            viewBox="0 0 24 18"
                            fill="none"
                            className="text-white group-hover:text-white/[0.12] transition-colors duration-700"
                            aria-hidden="true"
                          >
                            <path
                              d="M5.977 17.18C4.327 17.18 2.997 16.56 1.987 15.32C0.997 14.06 0.502 12.35 0.502 10.19C0.502 7.57 1.247 5.25 2.737 3.23C4.247 1.19 6.287 0.0200005 8.857 -0.419996L9.437 1.13C7.787 1.65 6.467 2.59 5.477 3.95C4.507 5.29 4.017 6.78 4.007 8.42C4.327 8.26 4.747 8.18 5.267 8.18C6.547 8.18 7.607 8.62 8.447 9.5C9.287 10.36 9.707 11.48 9.707 12.86C9.707 14.24 9.237 15.38 8.297 16.28C7.377 17.18 6.257 17.18 5.977 17.18ZM18.367 17.18C16.717 17.18 15.387 16.56 14.377 15.32C13.387 14.06 12.892 12.35 12.892 10.19C12.892 7.57 13.637 5.25 15.127 3.23C16.637 1.19 18.677 0.0200005 21.247 -0.419996L21.827 1.13C20.177 1.65 18.857 2.59 17.867 3.95C16.897 5.29 16.407 6.78 16.397 8.42C16.717 8.26 17.137 8.18 17.657 8.18C18.937 8.18 19.997 8.62 20.837 9.5C21.677 10.36 22.097 11.48 22.097 12.86C22.097 14.24 21.627 15.38 20.687 16.28C19.767 17.18 18.647 17.18 18.367 17.18Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>

                        <p className="text-white/65 text-[15px] font-light leading-[1.7] tracking-[0.01em] mb-6">
                          {entry.message}
                        </p>

                        <div className="h-px bg-white/[0.04] mb-4" />

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div
                                className={`w-8 h-8 rounded-full bg-gradient-to-br ${hashName(
                                  entry.name,
                                  AVATAR_BG_PALETTE
                                )} flex items-center justify-center ring-1 ring-white/[0.06]`}
                              >
                                <span
                                  className={`text-[11px] font-semibold ${hashName(
                                    entry.name,
                                    AVATAR_TEXT_PALETTE
                                  )} leading-none`}
                                >
                                  {getInitials(entry.name)}
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-white text-[13px] font-normal">
                                {entry.name}
                              </span>
                            </div>
                          </div>

                          <span className="text-white/15 text-[11px] font-light tracking-wide">
                            {formatEntryDate(entry.created_at)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom Subtle Gradient Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent"
        />
      </section>

      <Footer onNavigate={onNavigate} />
    </motion.div>
  );
}
