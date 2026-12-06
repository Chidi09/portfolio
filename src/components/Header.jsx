import React, { useState } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const Header = ({ darkMode, setDarkMode, scrollToSection, activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
  ];

  const handleNav = (id) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="studio-header">
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            aria-current={activeSection === item.id ? 'page' : undefined}
            onClick={() => handleNav(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        className="studio-wordmark"
        onClick={() => handleNav('hero')}
        aria-label="Chidi Ben home"
      >
        <span>✳</span> chidi ben<span className="wordmark-dot">.</span>
      </button>

      <div className="header-actions">
        <a
          className="social-circle desktop-social"
          href={personalData.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          className="social-circle desktop-social"
          href={personalData.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={darkMode}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span>{darkMode ? 'Light' : 'Dark'}</span>
        </button>
        <button
          className="pill-button header-contact"
          onClick={() => handleNav('contact')}
        >
          Let’s talk <ArrowUpRight size={15} />
        </button>
        <button
          className="mobile-menu-button social-circle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {[...navItems, { id: 'contact', label: 'Contact' }].map((item) => (
            <button key={item.id} onClick={() => handleNav(item.id)}>
              {item.label}
              <ArrowUpRight size={18} />
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
