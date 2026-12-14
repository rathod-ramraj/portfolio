import { useEffect, useState } from 'react';

const DISCORD_USER_ID = '1343627759997554708';
const LANYARD_API = `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`;
const STORAGE_KEY = 'rathod_discord_presence';

const STATUS_CONFIG = {
  online: { label: 'Online', color: '#23a55a' },
  idle: { label: 'Away', color: '#f0b232' },
  dnd: { label: 'Do Not Disturb', color: '#f23f43' },
  offline: { label: 'Offline', color: '#80848e' },
};

function formatElapsed(start) {
  if (!start) return '';
  const total = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export default function DiscordCard() {
  const [data, setData] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch {
        // ignore
      }
    }
    return null;
  });

  const [tick, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(LANYARD_API);
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled || !json?.success || !json.data) return;

        setData(json.data);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(json.data));
        } catch {
          // ignore
        }
      } catch {
        // keep cached data
      }
    }

    load();
    const interval = setInterval(load, 12000);
    const ticker = setInterval(() => setTick((t) => t + 1), 1000);

    return () => {
      cancelled = true;
      clearInterval(interval);
      clearInterval(ticker);
    };
  }, []);

  void tick;

  const status = data?.discord_status || 'offline';
  const statusInfo = STATUS_CONFIG[status] || STATUS_CONFIG.offline;

  const user = data?.discord_user || {
    id: DISCORD_USER_ID,
    username: 'rathod_ramraj',
    global_name: 'RAM',
    display_name: 'RAM',
    avatar: '1e8ca4bfb368bdb07a1ef2c2e1f8212a',
  };

  const avatarUrl = user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${user.avatar.startsWith('a_') ? 'gif' : 'png'}?size=256`
    : 'https://github.com/rathod-ramraj.png';

  const activities = (data?.activities || []).filter((a) => a.type !== 4);
  const customStatus = (data?.activities || []).find((a) => a.type === 4);
  const primaryActivity = activities[0] || null;

  return (
    <a
      id="discord"
      href={`https://discord.com/users/${DISCORD_USER_ID}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative h-[350px] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 cursor-pointer block"
      style={{ transform: 'none' }}
      aria-label="Discord Profile & Activity"
    >
      <div className="relative h-full p-8 flex flex-col justify-between">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(232, 255, 0, 0.4) 40px, rgba(232, 255, 0, 0.4) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(232, 255, 0, 0.4) 40px, rgba(232, 255, 0, 0.4) 41px)',
            }}
          />
        </div>

        {/* Top Content Area */}
        <div className="relative z-10">
          {/* Dual Icon Badges matching Reading & Watching card */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/10 bg-white/5 flex-shrink-0">
              <img
                src={avatarUrl}
                alt={user.username}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span
                className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-black"
                style={{ backgroundColor: statusInfo.color }}
              />
            </div>

            <div className="w-14 h-14 rounded-2xl bg-[#5865F2] border border-[#5865F2]/40 flex items-center justify-center shadow-lg shadow-[#5865F2]/25 flex-shrink-0">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
                aria-hidden="true"
              >
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </div>
          </div>

          {/* Heading - exact Big Shoulders font */}
          <h3 className="text-white text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-big-shoulders)] tracking-tight mb-3">
            Discord Presence
          </h3>

          {/* Subtitle - exact font-light gray text with accent */}
          <p className="text-gray-400 text-base md:text-lg font-light max-w-md">
            @{user.username}
            <span className="text-[#e8ff00] ml-2 font-mono text-xs uppercase tracking-wider">
              • {statusInfo.label}
            </span>
            {customStatus?.state && (
              <span className="block text-gray-300 text-sm mt-1 truncate">
                "{customStatus.state}"
              </span>
            )}
          </p>
        </div>

        {/* Bottom Status Card - matching Reading & Watching cards */}
        <div className="relative z-10 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: statusInfo.color }}
              />
              <span className="text-[#e8ff00] text-xs font-medium font-mono uppercase">
                {primaryActivity
                  ? primaryActivity.type === 2
                    ? 'Listening'
                    : 'Active Activity'
                  : 'Discord Status'}
              </span>
            </div>
            {primaryActivity?.timestamps?.start && (
              <span className="text-white/40 text-[11px] font-mono">
                {formatElapsed(primaryActivity.timestamps.start)}
              </span>
            )}
          </div>

          <p className="text-white text-sm font-medium truncate">
            {primaryActivity ? primaryActivity.name : `${statusInfo.label} & Ready to Chat`}
          </p>
          <p className="text-gray-400 text-xs truncate mt-0.5 font-light">
            {primaryActivity?.details ||
              primaryActivity?.state ||
              'Click to message on Discord'}
          </p>
        </div>

        {/* Signature Top-Right Hover Arrow Circle */}
        <div className="card-arrow-circle absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors z-20">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>
    </a>
  );
}
