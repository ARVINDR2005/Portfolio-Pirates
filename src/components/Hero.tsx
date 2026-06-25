// Hero.tsx – Cinematic hero section
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GiCompass, GiAnchor, GiOpenTreasureChest, GiShipWreck } from 'react-icons/gi';
import { FiDownload, FiMail, FiFolderPlus } from 'react-icons/fi';
import profileImg from "../assets/profile.jpeg";
import arvind_resume from "../assets/Arvind_Resume.pdf";

const TYPING_PHRASES = [
  'AI/ML Developer',
  'Full Stack Developer',
  'Problem Solver',
  'Hackathon Finalist',
  'Computer Science Engineer',
];

function useTypingEffect(phrases: string[], speed = 90, pause = 1500) {
  const [display, setDisplay] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setDisplay(current.slice(0, charIdx + 1));
          setCharIdx(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), pause);
        }
      } else {
        if (charIdx > 0) {
          setDisplay(current.slice(0, charIdx - 1));
          setCharIdx(c => c - 1);
        } else {
          setDeleting(false);
          setPhraseIdx(i => (i + 1) % phrases.length);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [display, deleting, charIdx, phraseIdx, phrases, speed, pause]);

  return display;
}

// Floating particles
const Particle = ({ x, y, size, delay, color }: { x: number; y: number; size: number; delay: number; color: string }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color }}
    animate={{
      y: [0, -30, 0],
      x: [0, 10, -5, 0],
      opacity: [0.3, 0.7, 0.3],
      scale: [1, 1.2, 0.8, 1],
    }}
    transition={{ duration: 6 + delay, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

// Ship silhouette (SVG)
const ShipSilhouette = () => (
  <svg viewBox="0 0 400 200" className="w-full max-w-lg opacity-20" style={{ filter: 'drop-shadow(0 0 20px rgba(250,204,21,0.15))' }}>
    {/* Hull */}
    <path d="M 60 140 Q 200 180 340 140 L 320 160 Q 200 195 80 160 Z" fill="#CBD5E1" />
    {/* Main mast */}
    <line x1="200" y1="40" x2="200" y2="155" stroke="#CBD5E1" strokeWidth="3"/>
    {/* Fore mast */}
    <line x1="140" y1="70" x2="140" y2="155" stroke="#CBD5E1" strokeWidth="2.5"/>
    {/* Main sail */}
    <path d="M 200 45 L 260 90 L 200 130 Z" fill="#CBD5E1" opacity="0.6"/>
    <path d="M 200 45 L 145 80 L 200 120 Z" fill="#CBD5E1" opacity="0.4"/>
    {/* Fore sail */}
    <path d="M 140 75 L 185 105 L 140 135 Z" fill="#CBD5E1" opacity="0.5"/>
    {/* Bowsprit */}
    <line x1="60" y1="140" x2="10" y2="100" stroke="#CBD5E1" strokeWidth="2"/>
    {/* Top cross */}
    <line x1="185" y1="60" x2="215" y2="60" stroke="#CBD5E1" strokeWidth="2"/>
    {/* Flag */}
    <path d="M 200 40 L 220 50 L 200 60 Z" fill="#FACC15" opacity="0.8"/>
  </svg>
);

// Compass frame for profile
const CompassFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-52 h-52 md:w-64 md:h-64 flex items-center justify-center">
    {/* Outer rotating ring */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{ border: '3px solid transparent', borderTopColor: '#FACC15', borderRightColor: '#B45309' }}
      animate={{ rotate: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
    />
    <motion.div
      className="absolute inset-2 rounded-full"
      style={{ border: '1px solid rgba(250,204,21,0.3)' }}
      animate={{ rotate: -360 }}
      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
    />
    {/* Cardinal points */}
    {['N','E','S','W'].map((dir, i) => {
      const positions = [
        { top: '-12px', left: '50%', transform: 'translateX(-50%)' },
        { right: '-12px', top: '50%', transform: 'translateY(-50%)' },
        { bottom: '-12px', left: '50%', transform: 'translateX(-50%)' },
        { left: '-12px', top: '50%', transform: 'translateY(-50%)' },
      ];
      return (
        <span
          key={dir}
          className="absolute font-cinzel text-xs font-bold z-10"
          style={{ color: dir === 'N' ? '#FACC15' : '#CBD5E1', ...positions[i] }}
        >
          {dir}
        </span>
      );
    })}
    {/* Inner glow */}
    <div className="absolute inset-4 rounded-full" style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.08) 0%, transparent 70%)' }} />
    {/* Profile circle */}
    <div className="relative z-10 w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden"
      style={{ border: '2px solid rgba(250,204,21,0.4)', boxShadow: '0 0 30px rgba(250,204,21,0.2)' }}>
      {children}
    </div>
  </div>
);

const Hero = () => {
  const typed = useTypingEffect(TYPING_PHRASES);
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Stars
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 60,
    size: Math.random() > 0.8 ? 3 : 2,
    delay: Math.random() * 4,
  }));

  // Floating coins
  const coins = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 90 + 5,
    y: Math.random() * 80 + 10,
    delay: i * 0.8,
  }));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 60%, #020617 100%)' }}
    >
      {/* Stars */}
      {stars.map(s => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2 + s.delay, repeat: Infinity, delay: s.delay * 0.5 }}
        />
      ))}

      {/* Moon */}
      <div className="absolute top-12 right-16 md:top-24 md:right-32">
        <motion.div
          className="w-20 h-20 md:w-28 md:h-28 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #F5E6C8, #CBD5E1)',
            boxShadow: '0 0 60px rgba(245,230,200,0.3), 0 0 120px rgba(245,230,200,0.1)',
          }}
          animate={{ scale: [1, 1.03, 1], boxShadow: ['0 0 60px rgba(245,230,200,0.3)', '0 0 90px rgba(245,230,200,0.4)', '0 0 60px rgba(245,230,200,0.3)'] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      {/* Ship silhouette */}
      <motion.div
        className="absolute bottom-32 right-0 md:right-8 pointer-events-none"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ShipSilhouette />
      </motion.div>

      {/* Mist layer */}
      <div className="absolute bottom-20 left-0 right-0 h-40 pointer-events-none mist"
        style={{ background: 'linear-gradient(to top, rgba(45,212,191,0.05) 0%, transparent 100%)' }} />

      {/* Floating sea dust particles */}
      {coins.map(c => (
        <motion.div
          key={c.id}
          className="absolute pointer-events-none text-yellow-400 text-sm font-bold"
          style={{ left: `${c.x}%`, top: `${c.y}%` }}
          animate={{ y: [0, -25, 0], rotate: [0, 180, 360], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 5 + c.delay, repeat: Infinity, delay: c.delay }}
        >
          ✦
        </motion.div>
      ))}

      {/* Floating compass */}
      <motion.div
        className="absolute top-32 left-8 md:left-24 opacity-20 pointer-events-none"
        animate={{ y: [0, -15, 0], rotate: [0, 10, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <GiCompass className="text-8xl text-yellow-400" />
      </motion.div>

      {/* Main content */}
      <div className="container-fluid relative z-10 grid md:grid-cols-2 gap-12 items-center py-24 pt-28">
        {/* Text content */}
        <div className="text-center md:text-left order-2 md:order-1">
          {/* Tag */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-cinzel tracking-widest"
            style={{ background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.25)', color: '#FACC15' }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GiCompass className="text-base" />
            The Voyage Begins
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="font-cinzel font-black mb-4 leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#F5E6C8' }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Ahoy, I'm{' '}
            <span className="shimmer-text">{personalInfo.name}</span>
          </motion.h1>

          {/* Typing subtitle */}
          <motion.div
            className="flex items-center gap-2 mb-6 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <span className="font-crimson text-2xl italic" style={{ color: '#2DD4BF' }}>
              {typed}
            </span>
            <span className="animate-pulse" style={{ color: '#FACC15', fontSize: '1.5rem' }}>|</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="font-crimson text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto md:mx-0"
            style={{ color: '#94A3B8' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            "{personalInfo.tagline}"
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <motion.button
              onClick={scrollToProjects}
              className="btn-gold flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              data-hover
            >
              <GiOpenTreasureChest className="text-lg" />
              View My Projects
            </motion.button>

            <motion.a
              href={arvind_resume}
              download
              className="btn-outline-gold flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              data-hover
            >
              <FiDownload className="text-lg" />
              Download Resume
            </motion.a>

            <motion.button
              onClick={scrollToContact}
              className="btn-outline-gold flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              data-hover
            >
              <FiMail className="text-lg" />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="flex gap-8 mt-10 justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {[
              { label: 'Projects', value: '4+' },
              { label: 'Hackathons', value: '5+' },
              { label: 'Awards', value: '5' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="font-cinzel font-bold text-2xl text-gold-gradient">{stat.value}</div>
                <div className="text-xs font-medium tracking-widest" style={{ color: '#94A3B8' }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Profile image (right side) */}
        <motion.div
          className="flex justify-center order-1 md:order-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
           <CompassFrame>
                <img src={profileImg}
                alt="Arvind"
                className="w-full h-full object-cover rounded-full" />
          </CompassFrame>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="font-cinzel text-xs tracking-widest" style={{ color: '#B45309' }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <GiAnchor className="text-2xl" style={{ color: '#FACC15' }} />
        </motion.div>
      </motion.div>

      {/* Waves at bottom */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '120px' }}>
        <div className="wave" />
        <div className="wave wave2" />
        <div className="wave wave3" />
      </div>
    </section>
  );
};

export default Hero;
