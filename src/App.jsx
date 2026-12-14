import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import About from './components/About.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import CurtainTransition from './components/CurtainTransition.jsx';
import Experience from './components/Experience.jsx';
import Footer from './components/Footer.jsx';
import GuestbookPage from './components/GuestbookPage.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import Preloader from './components/Preloader.jsx';
import Projects from './components/Projects.jsx';
import ProjectsPage from './components/ProjectsPage.jsx';
import TechMarquee from './components/TechMarquee.jsx';
import Testimonials, { SHOW_CLIENT_REVIEWS } from './components/Testimonials.jsx';
import ToolsPage from './components/ToolsPage.jsx';
import Workspace from './components/Workspace.jsx';
import { LenisContext } from './context/LenisContext.jsx';
import portfolioData from './data/portfolioData.js';

const bodyClasses = [
  'geist_a71539c9-module__T19VSG__variable',
  'geist_mono_8d43a2aa-module__8Li5zG__variable',
  'manrope_8a9ba0f-module__G6cKKa__variable',
  'bebas_neue_6b159097-module__OyH8sW__variable',
  'cedarville_cursive_96399b3d-module__eL0gYW__variable',
  'antialiased',
].join(' ');

export default function App() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const lenisRef = useRef(null);
  const pendingHashRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollToTarget = useCallback((target, options = {}) => {
    if (target === null || target === undefined || target === '') return;
    const { immediate = false } = options;

    if (lenisRef.current) {
      if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (!el) return;
        const absTop = Math.max(0, window.scrollY + el.getBoundingClientRect().top);
        lenisRef.current.resize();
        lenisRef.current.scrollTo(absTop, {
          immediate,
          duration: immediate ? 0 : 1.1,
        });
        return;
      }
      lenisRef.current.scrollTo(target, {
        immediate,
        duration: immediate ? 0 : 1.1,
      });
      if (immediate && typeof target === 'number') {
        window.scrollTo(0, target);
      }
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({
        top: target,
        behavior: immediate ? 'auto' : 'smooth',
      });
      return;
    }
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to) => {
      if (!to) return;

      if (to.endsWith('.pdf')) {
        window.open(to, '_blank', 'noopener,noreferrer');
        return;
      }

      const matchedRoute = ['/tools', '/guestbook', '/projects'].find(
        (path) => to === path || to.startsWith(path)
      );
      if (matchedRoute) {
        const alreadyOnRoute = window.location.pathname.startsWith(matchedRoute);
        if (!alreadyOnRoute) {
          window.history.pushState({}, '', matchedRoute);
        }
        setRoute(matchedRoute);
        scrollToTarget(0, { immediate: !alreadyOnRoute });
      } else if (to === '/' || to === '' || to === '#home') {
        const alreadyHome = window.location.pathname === '/';
        if (!alreadyHome) {
          window.history.pushState({}, '', '/');
          setRoute('/');
          scrollToTarget(0, { immediate: true });
        } else {
          scrollToTarget(0);
        }
      } else if (to.startsWith('#')) {
        if (window.location.pathname !== '/') {
          pendingHashRef.current = to;
          window.history.pushState({}, '', '/' + to);
          setRoute('/');
        } else {
          scrollToTarget(to);
        }
      }
    },
    [scrollToTarget]
  );

  useEffect(() => {
    const handleGlobalClick = (event) => {
      if (event.defaultPrevented) return;
      const anchor = event.target.closest('a');
      if (!anchor) return;

      const targetAttr = anchor.getAttribute('target');
      if (targetAttr === '_blank') return;

      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.endsWith('.pdf')
      ) {
        return;
      }

      if (
        href === '/tools' ||
        href === '/guestbook' ||
        href === '/projects' ||
        href === '/' ||
        href.startsWith('#')
      ) {
        event.preventDefault();
        navigate(href);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [navigate]);

  const isToolsPage = route === '/tools' || route.startsWith('/tools');
  const isGuestbookPage = route === '/guestbook' || route.startsWith('/guestbook');
  const isProjectsPage = route === '/projects' || route.startsWith('/projects');
  const routeKey = isToolsPage
    ? 'tools'
    : isGuestbookPage
      ? 'guestbook'
      : isProjectsPage
        ? 'projects'
        : 'home';

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      scrollToTarget(0, { immediate: true });
    }
  }, [routeKey, scrollToTarget]);

  const handleCurtainEntered = useCallback(() => {
    const hash = pendingHashRef.current || window.location.hash;
    window.requestAnimationFrame(() => {
      if (hash) {
        pendingHashRef.current = null;
        scrollToTarget(hash, { immediate: true });
      } else {
        scrollToTarget(0, { immediate: true });
      }
    });
  }, [scrollToTarget]);

  return (
    <LenisContext.Provider
      value={{
        lenis: lenisRef.current,
        stopScroll,
        startScroll,
        scrollToTarget,
      }}
    >
      <div className={bodyClasses}>
        <Preloader onFinish={() => setPreloaderDone(true)} />
        <Navbar
          links={portfolioData.navigationLinks}
          onNavigate={navigate}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />
        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          onNavigate={navigate}
        />

        <main className="relative min-h-screen overflow-x-clip bg-black">
          <CurtainTransition
            routeKey={routeKey}
            onCurtainEntered={handleCurtainEntered}
          >
            {isToolsPage ? (
              <ToolsPage onNavigate={navigate} />
            ) : isGuestbookPage ? (
              <GuestbookPage onNavigate={navigate} />
            ) : isProjectsPage ? (
              <ProjectsPage onNavigate={navigate} />
            ) : (
              <>
                <Hero ready={preloaderDone} />
                <About />
                <Projects onNavigate={navigate} />
                <Experience />
                <TechMarquee />
                {SHOW_CLIENT_REVIEWS ? <Testimonials /> : <div className="pt-16 sm:pt-20 md:pt-24 bg-black" aria-hidden="true" />}
                <Workspace onNavigate={navigate} />
                <Footer onNavigate={navigate} />
              </>
            )}
          </CurtainTransition>
        </main>
      </div>
    </LenisContext.Provider>
  );
}
