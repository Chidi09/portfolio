import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Footer = ({ personalData }) => {
  return (
    <footer className="studio-footer">
      <span>© {personalData.currentYear} Chidi Ben</span>
      <span>THOUGHTFULLY MADE. ALWAYS EVOLVING.</span>
      <button
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
          })
        }
      >
        Back to the top <ArrowUpRight size={16} />
      </button>
    </footer>
  );
};

export default Footer;
