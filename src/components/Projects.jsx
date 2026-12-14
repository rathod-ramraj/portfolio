import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const PROJECTS = [
  {
    id: 'nezuko',
    title: 'Nezuko',
    category: 'Web Push',
    year: '2026',
    description:
      'Web push notification platform supporting single-script integration, VAPID authentication, Service Worker background listeners, and cross-browser delivery.',
    image: '/projects/nezuko.svg',
    github: 'https://github.com/rathod-ramraj/nezukoo',
    technologies: ['JavaScript', 'VAPID Auth', 'Service Workers', 'Web Push API', 'Node.js'],
  },
  {
    id: 'ecosangam',
    title: 'EcoSangam',
    category: 'Sustainability & AI',
    year: '2025',
    description:
      'Full-stack sustainability platform featuring AI-generated carbon reduction insights via the Gemini API, real-time analytics, ARIMA forecasting, and OAuth.',
    image: '/projects/ecosangam.svg',
    github: 'https://github.com/rathod-ramraj/hackathon',
    technologies: ['React', 'Gemini AI', 'ARIMA', 'OAuth', 'Analytics'],
  },
  {
    id: 'oneflix',
    title: 'OneFlix',
    category: 'Media Streaming',
    year: '2025',
    description:
      'Responsive media streaming and discovery web app consuming TMDB REST APIs with debounced search, dynamic route-based playback, and asset caching.',
    image: '/projects/oneflix.jpg',
    github: 'https://github.com/rathod-ramraj/yorwatch',
    technologies: ['React', 'TMDB API', 'Tailwind CSS', 'REST APIs', 'Vite'],
  },
  {
    id: 'hostel-ms',
    title: 'Hostel Management System',
    category: 'Full-Stack Portal',
    year: '2024',
    description:
      'Full-stack administrative portal for automated room allocation, student records, role-based access control (Admin/Student), and real-time room availability.',
    image: '/projects/hostel.svg',
    github: 'https://github.com/rathod-ramraj/hostel-management-system',
    technologies: ['React', 'Node.js', 'MongoDB', 'RBAC Auth', 'REST APIs'],
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -32]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1.14, 1]);

  return (
    <motion.article
      ref={cardRef}
      style={{ y: cardY }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer"
    >
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] rounded-2xl"
        aria-label={`View ${project.title} on GitHub`}
      >
        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#111111] border border-white/10 transition-colors duration-300 group-hover:border-white/20 mb-4">
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div style={{ scale: imageScale }} className="w-full h-full">
              <img
                src={project.image}
                alt={`${project.title} Preview`}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </motion.div>

          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex items-center justify-center backdrop-blur-[2px]">
            <span className="text-white text-base sm:text-lg font-medium flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
              View Project →
            </span>
          </div>
        </div>

        <h3 className="text-white text-xl sm:text-2xl font-semibold mb-1.5 transition-colors duration-200 group-hover:text-[#e8ff00]">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed">
          {project.description}
        </p>
      </a>
    </motion.article>
  );
}

export default function Projects({ onNavigate }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.4, 1], [32, 0, -32]);

  const handleViewAll = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/projects');
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-left mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-white text-7xl sm:text-8xl md:text-9xl lg:text-10xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-14 sm:leading-25 md:leading-25 lg:leading-25 font-black">
            Selected
            <br />
            Works<span className="text-[#FF0000]">.</span>
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base md:text-lg max-w-xl font-light leading-relaxed">
            Featured builds across product design and full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-12 sm:mt-16 flex flex-wrap items-center gap-4">
          <motion.a
            href="/projects"
            onClick={handleViewAll}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-black hover:bg-gray-100 transition-colors text-sm sm:text-base font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
          >
            <span>VIEW ALL MY WORKS</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>

          <motion.a
            href="https://github.com/rathod-ramraj"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-white/20 text-white hover:border-[#e8ff00] hover:text-[#e8ff00] transition-colors text-sm sm:text-base font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
          >
            <span>More Builds on GitHub</span>
            <span aria-hidden="true">→</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
