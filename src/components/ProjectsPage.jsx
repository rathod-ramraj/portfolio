import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useLenis } from '../context/LenisContext.jsx';
import Footer from './Footer.jsx';
import { PROJECTS } from './Projects.jsx';

function ShowcaseProjectCard({ project, index, layout = 'featured' }) {
  const isFeatured = layout === 'featured';

  return (
    <motion.a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.23, 1, 0.32, 1] }}
      whileTap={{ scale: 0.995 }}
      className={`group relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00] ${
        isFeatured ? 'rounded-3xl' : 'rounded-2xl'
      }`}
    >
      <div
        className={`relative overflow-hidden bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-700 ${
          isFeatured
            ? 'rounded-3xl h-[500px] md:h-[600px] lg:h-[700px]'
            : 'rounded-2xl h-[400px] md:h-[500px]'
        }`}
      >
        {/* Background Media + Dark Scrims */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </div>

        {/* Overlay Metadata & Details */}
        <div className="absolute inset-0 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-white/40 text-xs font-light tracking-wider uppercase">
                {project.category}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="text-white/40 text-xs font-light tabular-nums">
                {project.year}
              </span>
            </div>

            <motion.div
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-white/20 hover:border-white/40"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-5 h-5 text-white"
              >
                <path
                  fillRule="evenodd"
                  d="M8.25 3.75H19.5a.75.75 0 0 1 .75.75v11.25a.75.75 0 0 1-1.5 0V6.31L5.03 20.03a.75.75 0 0 1-1.06-1.06L17.69 5.25H8.25a.75.75 0 0 1 0-1.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </motion.div>
          </div>

          <div className="space-y-4">
            <div className="space-y-3">
              <h3
                className={`text-white font-light tracking-tight leading-none ${
                  isFeatured
                    ? 'text-4xl sm:text-5xl md:text-6xl'
                    : 'text-3xl sm:text-4xl md:text-5xl'
                }`}
              >
                {project.title}
              </h3>
              <p className="text-white/70 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs font-light"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Bottom Accent Hover Line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/0 group-hover:via-white/30 to-transparent transition-all duration-700" />
      </div>
    </motion.a>
  );
}

/**
 * Dedicated `/projects` showcase page following the reference editorial featured + 2-up grid rhythm.
 */
export default function ProjectsPage({ onNavigate }) {
  const { scrollToTarget } = useLenis();

  useEffect(() => {
    scrollToTarget(0, { immediate: true });
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [scrollToTarget]);

  const featuredLead = PROJECTS[0];
  const pairRow = PROJECTS.slice(1, 3);
  const featuredSecond = PROJECTS[3];
  const trailingRows = [];
  for (let i = 4; i < PROJECTS.length; i += 2) {
    trailingRows.push(PROJECTS.slice(i, i + 2));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="min-h-screen bg-black"
    >
      <section className="relative min-h-screen bg-black">
        {/* Hero Header */}
        <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-white/40 text-xs font-light tracking-[0.4em] uppercase mb-6">
                Selected Works
              </p>
              <h1 className="text-white text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-[0.85] max-w-5xl">
                Projects<span className="text-[#FF0000]">.</span>
              </h1>
              <p className="text-white/60 text-lg sm:text-xl font-light mt-8 max-w-2xl leading-relaxed">
                A curated collection of work by Rathod Ramraj that showcases
                innovation, creativity, and technical excellence.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Showcase Editorial Masonry Layout */}
        <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 pb-20">
          <div className="max-w-[1600px] mx-auto">
            {featuredLead && (
              <ShowcaseProjectCard
                project={featuredLead}
                index={0}
                layout="featured"
              />
            )}

            {pairRow.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-6 md:mt-8">
                {pairRow.map((project, idx) => (
                  <ShowcaseProjectCard
                    key={project.id}
                    project={project}
                    index={idx + 1}
                    layout="medium"
                  />
                ))}
              </div>
            )}

            {featuredSecond && (
              <div className="mt-6 md:mt-8">
                <ShowcaseProjectCard
                  project={featuredSecond}
                  index={3}
                  layout="featured"
                />
              </div>
            )}

            {trailingRows.map((row, rIdx) => (
              <div
                key={`row-${rIdx}`}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-6 md:mt-8"
              >
                {row.map((project, pIdx) => (
                  <ShowcaseProjectCard
                    key={project.id}
                    project={project}
                    index={4 + rIdx * 2 + pIdx}
                    layout="medium"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent pointer-events-none" />
      </section>

      <Footer onNavigate={onNavigate} />
    </motion.div>
  );
}
