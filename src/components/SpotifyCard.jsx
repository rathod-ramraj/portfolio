import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const DISCORD_USER_ID = '1343627759997554708';
const LANYARD_API = `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`;
const STORAGE_KEY = 'rathod_last_played_spotify';

const DEFAULT_TRACK = {
  song: 'Shape of You',
  artist: 'Ed Sheeran',
  album: '÷ (Divide)',
  album_art_url: null,
  track_id: null,
};

export default function SpotifyCard() {
  const [spotifyData, setSpotifyData] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch {
        // ignore parse error
      }
    }
    return DEFAULT_TRACK;
  });

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchLanyard() {
      try {
        const res = await fetch(LANYARD_API);
        if (!res.ok) return;
        const json = await res.json();
        if (cancelled || !json?.success || !json.data) return;

        const isListening = Boolean(json.data.listening_to_spotify && json.data.spotify);
        setIsPlaying(isListening);

        if (isListening && json.data.spotify) {
          const track = json.data.spotify;
          setSpotifyData(track);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(track));
          } catch {
            // ignore
          }
        }
      } catch {
        // fail silently and keep current/cached data
      }
    }

    fetchLanyard();
    const interval = setInterval(fetchLanyard, 12000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const songTitle = spotifyData?.song || DEFAULT_TRACK.song;
  const songArtist = spotifyData?.artist || DEFAULT_TRACK.artist;
  const songAlbum = spotifyData?.album || DEFAULT_TRACK.album;
  const albumArt = spotifyData?.album_art_url || null;
  const spotifyUrl = spotifyData?.track_id
    ? `https://open.spotify.com/track/${spotifyData.track_id}`
    : 'https://open.spotify.com';

  return (
    <a
      href={spotifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block relative h-[400px] md:h-[450px] bg-gradient-to-br from-[#1DB954]/20 to-[#191414] rounded-3xl overflow-hidden border border-[#1DB954]/20 p-8 hover:border-[#1DB954]/40 transition-colors"
      style={{ transform: 'none' }}
      aria-label={`Spotify: ${songTitle} by ${songArtist}`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center shadow-lg shadow-[#1DB954]/30">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="white"
              aria-hidden="true"
            >
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
          </div>
          <span className="text-[#1DB954] text-sm font-medium tracking-wider font-mono">
            {isPlaying ? 'NOW PLAYING' : 'LAST PLAYED'}
          </span>
        </div>

        {/* Live Pulse Badge */}
        {isPlaying && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1DB954]/10 border border-[#1DB954]/30 text-[#1DB954] text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954] animate-pulse" />
            Live
          </span>
        )}
      </div>

      {/* Center Vinyl Turntable Visual */}
      <div className="w-full aspect-square max-h-[180px] mb-4 relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden">
        <div className="w-full h-full flex items-center justify-center relative p-4">
          {/* Always Rotating Vinyl Disc */}
          <div
            className="w-[85%] aspect-square rounded-full bg-gradient-to-br from-gray-900 via-gray-800 to-black relative shadow-2xl animate-vinyl-spin"
            style={{
              animation: 'vinyl-spin 6s linear infinite',
              transformOrigin: 'center center',
            }}
          >
            {/* Grooves */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle, transparent 0px, transparent 8px, rgba(255, 255, 255, 0.03) 8px, rgba(255, 255, 255, 0.03) 9px)',
              }}
            />

            {/* Center Label / Album Cover */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full overflow-hidden border-2 border-gray-700 flex items-center justify-center shadow-xl bg-black">
              {albumArt ? (
                <img
                  src={albumArt}
                  alt={songAlbum}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-red-900 to-red-950 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-black border border-white/20" />
                </div>
              )}
            </div>

            {/* Shine Overlay */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
          </div>

          {/* Tonearm */}
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 origin-right transition-transform duration-500 ease-out pointer-events-none"
            style={{
              transform: isPlaying ? 'rotate(-25deg)' : 'rotate(-15deg)',
            }}
          >
            <div className="w-16 h-1 bg-gradient-to-r from-gray-600 to-gray-500 rounded-full relative shadow-lg">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Song Details */}
      <div>
        <h4 className="text-white text-xl font-semibold mb-1 truncate group-hover:text-[#1DB954] transition-colors">
          {songTitle}
        </h4>
        <p className="text-gray-400 text-sm truncate mb-1 font-light">
          {songArtist}
        </p>
        <p className="text-gray-500 text-xs truncate font-mono">
          {songAlbum}
        </p>
      </div>

      {/* Animated Equalizer Bars */}
      <div className="absolute bottom-8 right-8 flex items-end gap-1 h-6">
        <motion.div
          animate={{ height: isPlaying ? ['10px', '22px', '10px'] : ['8px', '13px', '8px'] }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1 bg-[#1DB954] rounded-full"
        />
        <motion.div
          animate={{ height: isPlaying ? ['16px', '10px', '24px', '16px'] : ['11px', '7px', '14px', '11px'] }}
          transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
          className="w-1 bg-[#1DB954] rounded-full"
        />
        <motion.div
          animate={{ height: isPlaying ? ['12px', '20px', '8px', '12px'] : ['9px', '13px', '7px', '9px'] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="w-1 bg-[#1DB954] rounded-full"
        />
      </div>
    </a>
  );
}
