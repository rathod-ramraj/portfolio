import MarqueeTrack from './MarqueeTrack.jsx';

const STACK_ROW_ONE = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'MongoDB',
  'PostgreSQL',
  'Python',
  'Flask',
  'Docker',
  'Git & GitHub',
  'Vite',
  'Gemini AI',
  'REST APIs',
];

const STACK_ROW_TWO = [
  ...STACK_ROW_ONE.slice(6),
  ...STACK_ROW_ONE.slice(0, 6),
];

function TechItemsRow({ items, rowKey }) {
  return items.map((tech, idx) => (
    <div
      key={`${rowKey}-${idx}`}
      className="flex items-center gap-4 md:gap-6 shrink-0"
    >
      <span className="text-[#e8ff00] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-[family-name:var(--font-big-shoulders)] tracking-wider uppercase whitespace-nowrap font-black">
        {tech}
      </span>
      <span
        className="text-gray-50 text-3xl sm:text-4xl md:text-6xl lg:text-7xl select-none"
        aria-hidden="true"
      >
        ✦
      </span>
    </div>
  ));
}

export default function TechMarquee() {
  return (
    <section
      aria-label="Technical Skills Marquee"
      className="relative w-full py-12 sm:py-16 md:py-20 bg-black overflow-hidden border-y border-white/10"
    >
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 md:w-44 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="space-y-1 sm:space-y-2">
        <MarqueeTrack durationSeconds={36} reverse={false} gap="1.5rem">
          <TechItemsRow items={STACK_ROW_ONE} rowKey="r1" />
        </MarqueeTrack>
        <MarqueeTrack durationSeconds={36} reverse={true} gap="1.5rem">
          <TechItemsRow items={STACK_ROW_TWO} rowKey="r2" />
        </MarqueeTrack>
      </div>
    </section>
  );
}
