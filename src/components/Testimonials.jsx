import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import MarqueeTrack from './MarqueeTrack.jsx';

const ROW_ONE = [
  {
    name: 'AAKASH TAJMIRUL',
    role: 'FOUNDER , KLAYPIX',
    avatar: '/profile.jpg',
    quote:
      '"RATHOD STANDS OUT AS A RELIABLE DESIGNER & DEVELOPER. HIS CLEAN CODE AND USER-FRIENDLY INTERFACES CONSISTENTLY ADD VALUE WITH DEPENDABLE INITIATIVE."',
  },
  {
    name: 'ANJITH REDDY',
    role: 'CO-FOUNDER , VISUALCRAFT',
    avatar: '/profile.jpg',
    quote:
      '"DEB\'S ATTENTION TO DETAIL AND FOCUS ON CREATING SMOOTH INTERFACES HELPED REFINE OUR WORK SIGNIFICANTLY. HIS DEVELOPMENT SKILLS STAND OUT CLEARLY."',
  },
  {
    name: 'YUVIKA BHARADWAJ',
    role: 'CREATIVE LEAD , CAMBER',
    avatar: '/profile.jpg',
    quote:
      '"WORKING WITH DEB HAS BEEN GENUINELY POSITIVE. HE BRINGS STRONG FULL-STACK KNOWLEDGE AND PROFESSIONAL PERSPECTIVE TO EVERY PROBLEM, MAKING COLLABORATION SMOOTH."',
  },
];

const ROW_TWO = [
  {
    name: 'JOSHUA SMITH',
    role: 'FOUNDER , HARMONICA',
    avatar: '/profile.jpg',
    quote:
      '"DEB\'S ATTENTION TO DETAIL AND FOCUS ON CREATING SMOOTH INTERFACES HELPED REFINE OUR WORK SIGNIFICANTLY. HIS DEVELOPMENT SKILLS STAND OUT CLEARLY."',
  },
  {
    name: 'SHASHANK KUMAR',
    role: 'CTO , DTABS TECHNOLOGIES',
    avatar: '/profile.jpg',
    quote:
      '"RATHOD IS A GREAT DEVELOPER WHO UNDERSTOOD OUR NEEDS AND IMPROVED THINGS EFFECTIVELY. HIS ATTENTION TO DETAIL MADE COLLABORATION COMFORTABLE."',
  },
  {
    name: 'ARPIT MITTAL',
    role: 'SOFTWARE DEVELOPER , TTI',
    avatar: '/profile.jpg',
    quote:
      '"RATHOD BRINGS BALANCED TECHNICAL UNDERSTANDING AND PRACTICAL THINKING TO COLLABORATIONS. HIS FULL-STACK KNOWLEDGE SIMPLIFIED COMPLEX IDEAS INTO USABLE, ELEGANT INTERFACES."',
  },
];

function ReviewCard({ review }) {
  return (
    <div className="inline-block w-[320px] sm:w-[400px] md:w-[480px] lg:w-[520px] bg-[#0a0a0a] border border-white/5 hover:border-white/15 transition-colors rounded-2xl p-6 md:p-8 relative flex-shrink-0">
      <div
        className="absolute top-6 right-6 md:top-8 md:right-8 text-white opacity-20 text-6xl md:text-7xl leading-none select-none"
        aria-hidden="true"
      >
        “
      </div>
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gray-700 overflow-hidden flex-shrink-0">
          <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800">
            <img
              alt={review.name}
              src={review.avatar}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold text-sm md:text-base tracking-wide">
            {review.name}
          </h3>
          <p className="text-gray-400 text-xs md:text-sm">{review.role}</p>
        </div>
      </div>
      <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-bold leading-relaxed whitespace-normal">
        {review.quote}
      </p>
    </div>
  );
}

function ReviewMarqueeRow({ reviews, reverse = false, rowId }) {
  const doubled = [...reviews, ...reviews];
  const cards = doubled.map((review, idx) => (
    <ReviewCard key={`${rowId}-${idx}`} review={review} />
  ));

  return (
    <div className="relative mb-3 overflow-hidden">
      <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
      <MarqueeTrack
        durationSeconds={30}
        reverse={reverse}
        gap="1rem"
        className="p-2"
        duplicateContent={cards}
      >
        {cards}
      </MarqueeTrack>
    </div>
  );
}

export const SHOW_CLIENT_REVIEWS = false;

export default function Testimonials() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.45, 1], [32, 0, -32]);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:pb-24 lg:pb-32 px-4 sm:px-6 md:px-8 lg:px-12 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-7xl sm:text-8xl md:text-9xl lg:text-10xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-14 sm:leading-25 md:leading-25 lg:leading-25 mb-6 md:mb-10 lg:mb-14 font-black"
        >
          Client
          <br />
          reviews<span className="text-[#FF0000]">.</span>
        </motion.h2>

        <ReviewMarqueeRow reviews={ROW_ONE} reverse={false} rowId="rev1" />
        <ReviewMarqueeRow reviews={ROW_TWO} reverse={true} rowId="rev2" />
      </div>
    </section>
  );
}
