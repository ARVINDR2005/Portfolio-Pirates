// Footer.tsx – Cinematic ship-deck footer
import { motion } from 'framer-motion';
import { navLinks, personalInfo } from '../data/portfolioData';
import { GiCompass, GiAnchor, GiShipWheel } from 'react-icons/gi';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { icon: <FiGithub />, href: personalInfo.github, label: 'GitHub' },
    { icon: <FiLinkedin />, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: <FiMail />, href: `mailto:${personalInfo.email}`, label: 'Email' },
  ];

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #030E1A 100%)' }}
    >
      {/* Top wave */}
      <div className="relative overflow-hidden" style={{ height: '80px' }}>
        <div className="wave" style={{ height: '80px' }} />
        <div className="wave wave2" style={{ height: '80px' }} />
      </div>

      {/* Wooden deck texture line */}
      <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, transparent, #B45309, #FACC15, #B45309, transparent)' }} />

      {/* Main footer content */}
      <div className="container-fluid py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <GiCompass className="text-4xl" style={{ color: '#FACC15' }} />
              </motion.div>
              <div>
                <h3 className="font-cinzel font-black text-xl text-gold-gradient">{personalInfo.name}</h3>
                <p className="text-xs font-crimson italic" style={{ color: '#94A3B8' }}>AI/ML & Full Stack Developer</p>
              </div>
            </div>
            <p className="font-crimson text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
              "{personalInfo.tagline}"
            </p>
          </motion.div>

          {/* Quick nav */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-cinzel font-bold text-sm tracking-widest mb-4" style={{ color: '#FACC15' }}>
              CHART THE COURSE
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-sm py-1 transition-colors font-crimson"
                  style={{ color: '#94A3B8' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#FACC15')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#94A3B8')}
                  data-hover
                >
                  ⟶ {link.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-cinzel font-bold text-sm tracking-widest mb-4" style={{ color: '#FACC15' }}>
              SIGNAL FLAGS
            </h4>
            <div className="flex gap-3 mb-6">
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.2)', color: '#FACC15' }}
                  whileHover={{ scale: 1.15, background: 'rgba(250,204,21,0.15)', boxShadow: '0 0 20px rgba(250,204,21,0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  data-hover
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-sm font-crimson" style={{ color: '#94A3B8' }}>
              <span style={{ color: '#FACC15' }}>{personalInfo.email}</span>
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-8" style={{ background: 'linear-gradient(90deg, transparent, rgba(250,204,21,0.3), transparent)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GiAnchor className="text-lg" style={{ color: '#B45309' }} />
            <p className="text-xs font-cinzel tracking-wide" style={{ color: '#94A3B8' }}>
              Designed & Developed by{' '}
              <span className="text-gold-gradient font-bold">{personalInfo.name}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <GiShipWheel className="text-base" style={{ color: '#B45309' }} />
            <p className="text-xs" style={{ color: '#64748B' }}>
              © 2025 All Rights Reserved
            </p>
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.2)', color: '#FACC15' }}
            whileHover={{ scale: 1.1, background: 'rgba(250,204,21,0.15)', y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
            data-hover
          >
            <FiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
