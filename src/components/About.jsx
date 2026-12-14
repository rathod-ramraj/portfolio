import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import TiltedCard from './TiltedCard.jsx';

const BIO_PARAGRAPHS = [
  "I'm an Information Technology undergraduate at Dr. B. R. Ambedkar National Institute of Technology, Jalandhar, passionate about software development, problem-solving, and building practical digital solutions.",
  'I have experience working with React.js, Next.js, Node.js, MongoDB, Python, C++, and modern web technologies. I enjoy developing full-stack applications, exploring new technologies, and improving my development and design skills.',
  "I'm also involved with GDGC NIT Jalandhar in the UI/UX domain and XCEED NIT Jalandhar as a Web Development Team Member. Currently focused on strengthening my skills in Data Structures and Algorithms, full-stack development, and UI/UX design while building meaningful projects and exploring opportunities to grow as a software developer.",
];

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -30]);
  const bodyY = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative pt-24 sm:pt-20 md:pt-24 lg:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 md:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center lg:items-start">
          {/* Bio & Resume Column */}
          <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
            <motion.h2
              style={{ y: headingY }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
            >
              Designer. Builder.
              <br />
              <span className="text-gray-400">Lifelong learner.</span>
            </motion.h2>

            <motion.div
              style={{ y: bodyY }}
              className="space-y-4 sm:space-y-6 text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed font-light"
            >
              {BIO_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.65,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-gray-400 text-xs sm:text-sm tracking-wide"
              >
                <span className="text-white/80 font-medium">
                  Technical Interests:
                </span>{' '}
                Full Stack Development | UI/UX Design | DSA | Software
                Engineering | Open Source
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 sm:pt-4"
            >
              <motion.a
                href="https://drive.google.com/file/d/1_FCSqZnWYXUGo0f-O8-pbHPDLKU0K5iQ/view"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[#e8ff00] text-black text-sm sm:text-base font-medium rounded-full hover:shadow-lg hover:shadow-[#e8ff00]/20 transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <motion.svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={{ y: [0, 3, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </motion.svg>
                View Resume
              </motion.a>
            </motion.div>
          </div>

          {/* Interactive 3D Portrait Column */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative inline-block">
              <TiltedCard
                imageSrc="/profile.jpg"
                altText="Portrait of Rathod Ramraj"
                captionText="Yup! That's Me"
                rotateAmplitude={12}
                scaleOnHover={1.05}
                showTooltip={true}
              />

              <motion.div
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.9,
                  delay: 0.6,
                  ease: [0.23, 1, 0.32, 1],
                }}
                style={{ left: 'calc(100% + 8px)', top: '1.5rem' }}
                className="hidden [@media(hover:hover)]:flex flex-col items-start absolute pointer-events-none select-none"
                aria-hidden="true"
              >
                <span className="text-white/70 font-[family-name:var(--font-cedarville)] text-xl whitespace-nowrap -rotate-3 mb-1 ml-2">
                  try hovering
                </span>
                <svg
                  width="48"
                  height="64"
                  viewBox="0 0 48 64"
                  fill="none"
                  className="text-white/50 -ml-1"
                >
                  <path
                    d="M 38 6 C 42 28, 20 48, 8 58"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 17 56 L 8 58 L 12 50"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
