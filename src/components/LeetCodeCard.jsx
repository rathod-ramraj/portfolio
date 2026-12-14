import { useEffect, useState } from 'react';

const LEETCODE_USERNAME = 'Rathod_Ramraj';
const PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

// Initial fallback based on live profile data
const INITIAL_DATA = {
  totalSolved: 229,
  totalQuestions: 4115,
  easySolved: 134,
  totalEasy: 976,
  mediumSolved: 91,
  totalMedium: 2148,
  hardSolved: 4,
  totalHard: 991,
  ranking: 750378,
};

export default function LeetCodeCard() {
  const [data, setData] = useState(INITIAL_DATA);

  useEffect(() => {
    let cancelled = false;

    const fetchStats = async () => {
      try {
        const res = await fetch(
          `https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`
        );
        if (!res.ok) throw new Error('Primary API error');
        const json = await res.json();
        if (!cancelled && json && typeof json.totalSolved === 'number') {
          setData({
            totalSolved: json.totalSolved,
            totalQuestions: json.totalQuestions || 4115,
            easySolved: json.easySolved || 0,
            totalEasy: json.totalEasy || 976,
            mediumSolved: json.mediumSolved || 0,
            totalMedium: json.totalMedium || 2148,
            hardSolved: json.hardSolved || 0,
            totalHard: json.totalHard || 991,
            ranking: json.ranking || 750378,
          });
          return;
        }
      } catch {
        // Fallback to secondary API
        try {
          const fallbackRes = await fetch(
            `https://alfa-leetcode-api.onrender.com/userProfile/${LEETCODE_USERNAME}`
          );
          if (!fallbackRes.ok) throw new Error('Fallback API error');
          const json = await fallbackRes.json();
          if (!cancelled && json && typeof json.totalSolved === 'number') {
            setData({
              totalSolved: json.totalSolved,
              totalQuestions: json.totalQuestions || 4115,
              easySolved: json.easySolved || 0,
              totalEasy: json.totalEasy || 976,
              mediumSolved: json.mediumSolved || 0,
              totalMedium: json.totalMedium || 2148,
              hardSolved: json.hardSolved || 0,
              totalHard: json.totalHard || 991,
              ranking: json.ranking || 750378,
            });
          }
        } catch {
          // Keep current fallback data
        }
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 60000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <a
      id="leetcode"
      href={PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative h-[350px] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 cursor-pointer block"
      style={{ transform: 'none' }}
      aria-label="LeetCode Profile & Statistics"
    >
      <div className="relative h-full p-8 flex flex-col justify-between">
        {/* Subtle Background Pattern - exact match to Discord card */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(232, 255, 0, 0.4) 40px, rgba(232, 255, 0, 0.4) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(232, 255, 0, 0.4) 40px, rgba(232, 255, 0, 0.4) 41px)',
            }}
          />
        </div>

        {/* Top Content Area - identical spacious layout to Discord card */}
        <div className="relative z-10">
          {/* Dual Icon Badges matching side Discord card */}
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-white/10 bg-white/5 flex-shrink-0">
              <img
                src="/profile.jpg"
                alt={LEETCODE_USERNAME}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span
                className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border-2 border-black"
                style={{ backgroundColor: '#FFA116' }}
              />
            </div>

            {/* Brand Logo Badge without glow */}
            <div className="w-14 h-14 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 128 128"
                width="32"
                height="32"
                aria-hidden="true"
              >
                <path
                  fill="#b3b1b0"
                  d="M117.555 76.558c0-3.957-3.008-7.178-6.72-7.178H57.159c-3.712 0-6.72 3.221-6.72 7.178 0 3.958 3.002 7.18 6.72 7.18h53.676c3.712.005 6.72-3.217 6.72-7.18"
                />
                <path
                  fill="#FFA116"
                  d="m18.79 96.996 23.003 23.26c5.19 5.221 12.363 7.744 20.283 7.744s15.094-2.73 20.294-7.968l13.803-14.065c2.72-2.741 2.624-7.28-.208-10.133-2.832-2.854-7.333-2.95-10.048-.208L71.645 109.53c-2.465 2.49-5.878 3.53-9.649 3.53s-7.179-1.04-9.653-3.53L29.419 86.26c-2.47-2.49-3.712-6.133-3.712-9.936s1.243-7.238 3.712-9.728l22.854-23.361c2.47-2.49 5.952-3.44 9.718-3.44s7.179 1.04 9.648 3.53l14.273 13.9c2.72 2.746 7.221 2.65 10.053-.203 2.832-2.859 2.928-7.398.208-10.14L82.37 32.825a26.64 26.64 0 0 0-12.758-7.094l-.18-.037 13.05-13.35c2.73-2.741 2.635-7.285-.197-10.139S74.945-.74 72.22 2.002L18.79 55.87c-5.19 5.237-7.905 12.464-7.905 20.454S13.6 91.77 18.79 96.996"
                />
                <path
                  fill="#ffffff"
                  d="M43.5 121.674a11.3 11.3 0 0 1-2.528-1.925c-7.078-7.11-14.187-14.187-21.249-21.318C9.115 87.721 7.445 72.1 15.531 59.39a32 32 0 0 1 4.475-5.355L71.33 2.605c3.333-3.34 7.99-3.478 11.088-.358 2.987 3.003 2.81 7.76-.416 11.019-4.101 4.139-8.208 8.267-12.315 12.4-.219.651-.747 1.067-1.2 1.531-4.603 4.672-9.334 9.222-13.872 13.963-.592.619-1.398.992-1.984 1.627-7.59 7.59-15.27 15.094-22.753 22.784-6.054 6.225-5.85 15.67.363 22.012 6.976 7.125 14.075 14.134 21.126 21.195.357.357.725.704 1.088 1.056 2.496 1.616 2.528 6.667.976 8.912-1.712 2.48-3.947 4-7.11 3.883-1.061-.032-1.936-.458-2.821-.955"
                />
              </svg>
            </div>
          </div>

          {/* Heading - exact Big Shoulders font */}
          <h3 className="text-white text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-big-shoulders)] tracking-tight mb-3">
            LeetCode Profile
          </h3>

          {/* Subtitle - matching side Discord card */}
          <p className="text-gray-400 text-base md:text-lg font-light max-w-md">
            @{LEETCODE_USERNAME}
            <span className="text-[#e8ff00] ml-2 font-mono text-xs uppercase tracking-wider">
              • Global Rank #{data.ranking.toLocaleString()}
            </span>
          </p>
        </div>

        {/* Bottom Status Card - clean, spacious, matching Discord card */}
        <div className="relative z-10 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#FFA116' }}
              />
              <span className="text-[#e8ff00] text-xs font-medium font-mono uppercase">
                Coding Activity
              </span>
            </div>
            <span className="text-white/40 text-[11px] font-mono">
              Top 18%
            </span>
          </div>

          <p className="text-white text-sm font-medium truncate">
            {data.totalSolved} Problems Solved
            <span className="text-white/40 font-light text-xs ml-2">
              • {data.totalQuestions} Questions
            </span>
          </p>
          <p className="text-gray-400 text-xs truncate mt-0.5 font-light">
            <span style={{ color: '#00b8a3' }}>{data.easySolved} Easy</span>
            {'  •  '}
            <span style={{ color: '#ffc01e' }}>{data.mediumSolved} Medium</span>
            {'  •  '}
            <span style={{ color: '#ef4444' }}>{data.hardSolved} Hard</span>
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
