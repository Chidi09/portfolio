import React, { useEffect, useState } from 'react';
import { personalData } from './data/portfolioData';
import Header from './components/Header';
import Hero from './components/Hero';
import Work from './components/Work';
import Capabilities from './components/Capabilities';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('darkMode')) === true;
    } catch {
      return false;
    }
  });
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    try {
      localStorage.setItem('darkMode', JSON.stringify(darkMode));
    } catch {
      // ignore storage errors
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', darkMode ? '#23262a' : '#c9d1d7');
  }, [darkMode]);

  useEffect(() => {
    let rafId;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty(
          '--scroll-progress',
          scrollable > 0 ? window.scrollY / scrollable : 0
        );
        const current = ['contact', 'about', 'work', 'hero'].find(
          (id) => document.getElementById(id)?.getBoundingClientRect().top <= 180
        );
        if (current) setActiveSection(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('has-entered');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0, rootMargin: '0px 0px -35px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const targetId = ['websites', 'flagships', 'archive'].includes(id) ? 'work' : id;
    document.getElementById(targetId)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <div className="site-frame">
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>
      <div className="reading-progress" aria-hidden="true" />
      <SEO />
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        scrollToSection={scrollToSection}
        activeSection={activeSection}
      />

      <main>
        <Hero personalData={personalData} scrollToSection={scrollToSection} />

        <div className="ribbon-clip">
          <div
            className="studio-ribbon"
            aria-label="Software, systems, and thoughtful interfaces"
          >
            <div aria-hidden="true">
              {Array.from({ length: 4 }, (_, idx) => (
                <span key={idx}>
                  GOOD SOFTWARE <b>✳</b> THOUGHTFUL INTERFACES <b>✳</b> BUILT TO LAST{' '}
                  <b>✳</b>
                </span>
              ))}
            </div>
          </div>
        </div>

        <Work />
        <Capabilities />
        <About personalData={personalData} />
        <Contact personalData={personalData} />
      </main>

      <Footer personalData={personalData} />
    </div>
  );
};

export default App;
