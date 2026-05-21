// Navbar.tsx – Fixed glassmorphism navbar with compass logo
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/portfolioData';
import { FiSun, FiMoon } from 'react-icons/fi';
import { GiCompass } from 'react-icons/gi';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar = ({ isDark, toggleTheme }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = navLinks.map(l => document.querySelector(l.href));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-dark shadow-2xl' : 'bg-transparent'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="container-fluid flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <motion.button
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-2.5 group"
            whileHover={{ scale: 1.05 }}
            data-hover
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <GiCompass className="text-3xl" style={{ color: '#FACC15' }} />
            </motion.div>
            <span className="font-cinzel font-bold text-lg text-gold-gradient tracking-wider">
              AR
            </span>
            <span className="hidden sm:block font-crimson text-sm italic" style={{ color: '#94A3B8' }}>
              Portfolio
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium font-cinzel tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-yellow-400' : 'text-slate-300 hover:text-yellow-400'
                  }`}
                  data-hover
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #B45309, #FACC15, #B45309)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Right side: theme + hamburger */}
          <div className="flex items-center gap-3">
            <motion.button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ border: '1.5px solid rgba(250,204,21,0.3)', background: 'rgba(7,26,45,0.5)' }}
              whileHover={{ scale: 1.1, borderColor: 'rgba(250,204,21,0.7)' }}
              whileTap={{ scale: 0.95 }}
              data-hover
            >
              {isDark ? (
                <FiSun className="text-yellow-400 text-lg" />
              ) : (
                <FiMoon className="text-yellow-400 text-lg" />
              )}
            </motion.button>

            {/* Hamburger */}
            <motion.button
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full"
              style={{ border: '1.5px solid rgba(250,204,21,0.3)', background: 'rgba(7,26,45,0.5)' }}
              onClick={() => setMenuOpen(!menuOpen)}
              whileTap={{ scale: 0.95 }}
              data-hover
            >
              {menuOpen ? (
                <HiX className="text-yellow-400 text-xl" />
              ) : (
                <HiMenuAlt3 className="text-yellow-400 text-xl" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 glass-dark flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close button */}
            <motion.button
              className="absolute top-5 right-5 text-yellow-400 text-2xl"
              onClick={() => setMenuOpen(false)}
              whileTap={{ scale: 0.9 }}
            >
              <HiX />
            </motion.button>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="mb-8"
            >
              <GiCompass className="text-6xl" style={{ color: '#FACC15' }} />
            </motion.div>

            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="py-3 text-2xl font-cinzel tracking-widest text-slate-200 hover:text-yellow-400 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                data-hover
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
