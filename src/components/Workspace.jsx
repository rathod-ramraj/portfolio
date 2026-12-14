import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import DiscordCard from './DiscordCard.jsx';
import LeetCodeCard from './LeetCodeCard.jsx';
import SpotifyCard from './SpotifyCard.jsx';

const WORKSPACE_TOOL_ICONS = [
  {
    id: 'apps',
    color: 'rgb(255, 99, 99)',
    fill: 'none',
    strokeWidth: 2,
    paths: [
      'M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
    ],
  },
  {
    id: 'vscode',
    color: 'rgb(0, 122, 204)',
    fill: 'none',
    strokeWidth: 2,
    paths: [
      'M16 3v18l4 -2.5v-13z',
      'M9.165 13.903l-4.165 3.597l-2 -1l4.333 -4.5m1.735 -1.802l6.932 -7.198v5l-4.795 4.141',
      'M16 16.5l-11 -10l-2 1l13 13.5',
    ],
  },
  {
    id: 'cursor',
    color: 'rgb(0, 212, 255)',
    fill: 'none',
    strokeWidth: 2,
    paths: [
      'M7.904 17.563a1.2 1.2 0 0 0 2.228 .308l2.09 -3.093l4.907 4.907a1.067 1.067 0 0 0 1.509 0l1.047 -1.047a1.067 1.067 0 0 0 0 -1.509l-4.907 -4.907l3.113 -2.09a1.2 1.2 0 0 0 -.309 -2.228l-13.582 -3.904l3.904 13.563z',
    ],
  },
  {
    id: 'obsidian',
    color: 'rgb(124, 58, 237)',
    fill: 'currentColor',
    strokeWidth: 0,
    paths: [
      'M19.355 18.538a68.967 68.959 0 0 0 1.858-2.954.81.81 0 0 0-.062-.9c-.516-.685-1.504-2.075-2.042-3.362-.553-1.321-.636-3.375-.64-4.377a1.707 1.707 0 0 0-.358-1.05l-3.198-4.064a3.744 3.744 0 0 1-.076.543c-.106.503-.307 1.004-.536 1.5-.134.29-.29.6-.446.914l-.31.626c-.516 1.068-.997 2.227-1.132 3.59-.124 1.26.046 2.73.815 4.481.128.011.257.025.386.044a6.363 6.363 0 0 1 3.326 1.505c.916.79 1.744 1.922 2.415 3.5zM8.199 22.569c.073.012.146.02.22.02.78.024 2.095.092 3.16.29.87.16 2.593.64 4.01 1.055 1.083.316 2.198-.548 2.355-1.664.114-.814.33-1.735.725-2.58l-.01.005c-.67-1.87-1.522-3.078-2.416-3.849a5.295 5.295 0 0 0-2.778-1.257c-1.54-.216-2.952.19-3.84.45.532 2.218.368 4.829-1.425 7.531zM5.533 9.938c-.023.1-.056.197-.098.29L2.82 16.059a1.602 1.602 0 0 0 .313 1.772l4.116 4.24c2.103-3.101 1.796-6.02.836-8.3-.728-1.73-1.832-3.081-2.55-3.831zM9.32 14.01c.615-.183 1.606-.465 2.745-.534-.683-1.725-.848-3.233-.716-4.577.154-1.552.7-2.847 1.235-3.95.113-.235.223-.454.328-.664.149-.297.288-.577.419-.86.217-.47.379-.885.46-1.27.08-.38.08-.72-.014-1.043-.095-.325-.297-.675-.68-1.06a1.6 1.6 0 0 0-1.475.36l-4.95 4.452a1.602 1.602 0 0 0-.513.952l-.427 2.83c.672.59 2.328 2.316 3.335 4.711.09.21.175.43.253.653z',
    ],
  },
  {
    id: 'brave',
    color: 'rgb(251, 84, 43)',
    fill: 'currentColor',
    strokeWidth: 0,
    paths: [
      'M15.68 0l2.096 2.38s1.84-.512 2.709.358c.868.87 1.584 1.638 1.584 1.638l-.562 1.381.715 2.047s-2.104 7.98-2.35 8.955c-.486 1.919-.818 2.66-2.198 3.633-1.38.972-3.884 2.66-4.293 2.916-.409.256-.92.692-1.38.692-.46 0-.97-.436-1.38-.692a185.796 185.796 0 01-4.293-2.916c-1.38-.973-1.712-1.714-2.197-3.633-.247-.975-2.351-8.955-2.351-8.955l.715-2.047-.562-1.381s.716-.768 1.585-1.638c.868-.87 2.708-.358 2.708-.358L8.321 0h7.36zm-3.679 14.936c-.14 0-1.038.317-1.758.69-.72.373-1.242.637-1.409.742-.167.104-.065.301.087.409.152.107 2.194 1.69 2.393 1.866.198.175.489.464.687.464.198 0 .49-.29.688-.464.198-.175 2.24-1.759 2.392-1.866.152-.108.254-.305.087-.41-.167-.104-.689-.368-1.41-.741-.72-.373-1.617-.69-1.757-.69zm0-11.278s-.409.001-1.022.206-1.278.46-1.584.46c-.307 0-2.581-.434-2.581-.434S4.119 7.152 4.119 7.849c0 .697.339.881.68 1.243l2.02 2.149c.192.203.59.511.356 1.066-.235.555-.58 1.26-.196 1.977.384.716 1.042 1.194 1.464 1.115.421-.08 1.412-.598 1.776-.834.364-.237 1.518-1.19 1.518-1.554 0-.365-1.193-1.02-1.413-1.168-.22-.15-1.226-.725-1.247-.95-.02-.227-.012-.293.284-.851.297-.559.831-1.304.742-1.8-.089-.495-.95-.753-1.565-.986-.615-.232-1.799-.671-1.947-.74-.148-.068-.11-.133.339-.175.448-.043 1.719-.212 2.292-.052.573.16 1.552.403 1.632.532.079.13.149.134.067.579-.081.445-.5 2.581-.541 2.96-.04.38-.12.63.288.724.409.094 1.097.256 1.333.256s.924-.162 1.333-.256c.408-.093.329-.344.288-.723-.04-.38-.46-2.516-.541-2.961-.082-.445-.012-.45.067-.579.08-.129 1.059-.372 1.632-.532.573-.16 1.845.009 2.292.052.449.042.487.107.339.175-.148.069-1.332.508-1.947.74-.615.233-1.476.49-1.565.986-.09.496.445 1.241.742 1.8.297.558.304.624.284.85-.02.226-1.026.802-1.247.95-.22.15-1.413.804-1.413 1.169 0 .364 1.154 1.317 1.518 1.554.364.236 1.355.755 1.776.834.422.079 1.08-.4 1.464-1.115.384-.716.039-1.422-.195-1.977-.235-.555.163-.863.355-1.066l2.02-2.149c.341-.362.68-.546.68-1.243 0-.697-2.695-3.96-2.695-3.96s-2.274.436-2.58.436c-.307 0-.972-.256-1.585-.461-.613-.205-1.022-.206-1.022-.206z',
    ],
  },
  {
    id: 'figma',
    color: 'rgb(242, 78, 30)',
    fill: 'currentColor',
    strokeWidth: 0,
    paths: [
      'M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z',
    ],
  },
  {
    id: 'modules',
    color: 'rgb(255, 215, 0)',
    fill: 'none',
    strokeWidth: 2,
    paths: [
      'M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
      'M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z',
    ],
  },
  {
    id: 'tasks',
    color: 'rgb(16, 185, 129)',
    fill: 'none',
    strokeWidth: 2,
    paths: [
      'M9.615 20h-2.615a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8',
      'M14 19l2 2l4 -4',
      'M9 8h4',
      'M9 12h2',
    ],
  },
];

export default function Workspace({ onNavigate }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.45, 1], [32, 0, -32]);

  const handleToolsClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/tools');
    }
  };

  const handleGuestbookClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/guestbook');
    }
  };

  return (
    <section
      id="around-here"
      ref={sectionRef}
      className="relative pb-20 sm:pb-24 md:pb-32 lg:pb-40 px-4 sm:px-6 md:px-8 lg:px-12 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto mt-12 sm:mt-4 md:mt-6 lg:mt-8">
        <motion.h2
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-[family-name:var(--font-big-shoulders)] tracking-tight uppercase leading-none mb-12 md:mb-16 lg:mb-20 font-black"
        >
          Around
          <br />
          here<span className="text-[#FF0000]">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
          {/* Card 1: Tools & Setup (lg:col-span-7) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.a
              href="/tools"
              onClick={handleToolsClick}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="group block relative h-[400px] md:h-[450px] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
            >
              {/* Subtle Yellow Grid Background */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(0deg, transparent, transparent 50px, rgb(232, 255, 0) 50px, rgb(232, 255, 0) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgb(232, 255, 0) 50px, rgb(232, 255, 0) 51px)',
                  }}
                />
              </div>

              <div className="relative h-full p-7 sm:p-8 md:p-10 flex flex-col justify-between">
                <div className="pr-14">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#e8ff00]/10 border border-[#e8ff00]/20 mb-4">
                    <span className="text-[#e8ff00] text-xs sm:text-sm font-medium tracking-wider">
                      EXPLORE
                    </span>
                  </div>
                  <h3 className="text-white text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-big-shoulders)] tracking-tight mb-2.5 font-bold">
                    Tools &amp; Setup
                  </h3>
                  <p className="text-gray-400 text-base sm:text-lg font-light max-w-md leading-relaxed">
                    Peek into my digital workspace and the tools I use daily to
                    bring ideas to life
                  </p>
                </div>

                {/* Staggered Bouncy Mini Tool Icons */}
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3 mt-4">
                  {WORKSPACE_TOOL_ICONS.map((icon, i) => (
                    <motion.div
                      key={icon.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.05 * i,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-14 sm:h-16 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center group/icon overflow-hidden relative tool-icon-bounce"
                    >
                      <svg
                        stroke="currentColor"
                        fill={icon.fill}
                        strokeWidth={icon.strokeWidth}
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="opacity-70 group-hover/icon:opacity-100 transition-opacity w-7 h-7 sm:w-8 sm:h-8"
                        style={{ color: icon.color }}
                        aria-hidden="true"
                      >
                        {icon.paths.map((d, pIdx) => (
                          <path key={pIdx} d={d} />
                        ))}
                      </svg>
                    </motion.div>
                  ))}
                </div>

                {/* Top-right Yellow Circle Arrow */}
                <div className="card-arrow-circle absolute top-7 right-7 sm:top-8 sm:right-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#e8ff00] flex items-center justify-center">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="black"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* Hover radial sheen */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 80% 20%, rgba(232, 255, 0, 0.07) 0%, transparent 65%)',
                }}
              />
            </motion.a>
          </motion.div>

          {/* Card 2: Live Spotify Card (lg:col-span-5) */}
          <motion.div
            id="spotify-card-root"
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              <SpotifyCard />
            </motion.div>
          </motion.div>

          {/* Card 3: Guestbook (lg:col-span-5) */}
          <motion.div
            id="guestbook"
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.a
              href="/guestbook"
              onClick={handleGuestbookClick}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="group block relative h-[350px] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-3xl overflow-hidden border border-white/5 hover:border-white/15 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff00]"
            >
              {/* Animated Yellow Squiggle Background Path */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
                viewBox="0 0 400 300"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M50,150 Q100,50 150,150 T250,150 Q300,200 350,150"
                  stroke="#e8ff00"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </svg>

              <div className="relative h-full p-8 flex flex-col justify-between z-10">
                <div>
                  <motion.div
                    whileHover={{ rotate: -6, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="w-12 h-12 rounded-2xl bg-[#e8ff00]/10 border border-[#e8ff00]/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#e8ff00"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                    </svg>
                  </motion.div>

                  <h3 className="text-white text-3xl md:text-4xl lg:text-5xl font-[family-name:var(--font-big-shoulders)] tracking-tight mb-2 font-bold">
                    Guestbook
                  </h3>
                  <p className="text-gray-400 text-base md:text-lg font-light leading-snug">
                    Leave your signature
                    <br />
                    <span className="text-white/50 text-sm">
                      Join the community
                    </span>
                  </p>
                </div>

                {/* 3 Animated Horizontal Hairline Bars */}
                <div className="space-y-2">
                  {[0, 1, 2].map((barIdx) => (
                    <motion.div
                      key={barIdx}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + barIdx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-px w-full bg-white/10 origin-left transition-colors"
                    />
                  ))}
                </div>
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
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </div>
            </motion.a>
          </motion.div>

          {/* Card 4: Live LeetCode Stats Card (lg:col-span-7) */}
          <motion.div
            id="leetcode-card-root"
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              <LeetCodeCard />
            </motion.div>
          </motion.div>

          {/* Card 5: Live Discord Presence Card (full-width row cleanly preserving Discord live status) */}
          <motion.div
            id="discord-card-root"
            className="md:col-span-2 lg:col-span-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              id="discord-presence"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              <DiscordCard />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
