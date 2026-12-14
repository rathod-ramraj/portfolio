import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const EXPERIENCE_ENTRIES = [
  {
    id: '1',
    role: 'UI/UX Member',
    company: 'GDGC, NIT Jalandhar',
    period: '( Nov 2026 - Present )',
  },
  {
    id: '2',
    role: 'Frontend Developer Intern',
    company: 'BlogstormAI (wprise.ai)',
    period: '( Jun 2026 - Jul 2026 )',
  },
  {
    id: '3',
    role: 'Cybersecurity Intern',
    company: 'C-DAC (Cyber Gyan)',
    period: '( Jun 2025 - Jul 2025 )',
  },
  {
    id: '4',
    role: 'Web Development Team',
    company: 'XCeed, NIT Jalandhar',
    period: '( 2025 - Present )',
  },
  {
    id: '5',
    role: 'Core Technical Member',
    company: 'Super Quant Coders',
    period: '( 2025 - Present )',
  },
  {
    id: '6',
    role: 'Student Coordinator',
    company: 'National Service Scheme (NSS)',
    period: '( Aug 2024 - Dec 2024 )',
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.45, 1], [32, 0, -32]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-7xl sm:text-8xl md:text-9xl lg:text-10xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-none mb-6 md:mb-10 lg:mb-14 font-black"
        >
          Experience<span className="text-[#FF0000]">.</span>
        </motion.h2>

        <div className="border border-white/20">
          {EXPERIENCE_ENTRIES.map((item, idx) => {
            const isLast = idx === EXPERIENCE_ENTRIES.length - 1;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 p-6 md:p-8 lg:p-10 hover:bg-white/5 transition-colors ${
                  isLast ? '' : 'border-b border-white/20'
                }`}
              >
                <div className="md:col-span-2">
                  <span className="text-white font-medium text-sm md:text-base">
                    {item.id}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <span className="text-gray-400 text-sm md:text-base">
                    {item.role}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <span className="text-white font-medium text-sm md:text-base uppercase tracking-wide">
                    {item.company}
                  </span>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="text-white font-medium text-sm md:text-base whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
