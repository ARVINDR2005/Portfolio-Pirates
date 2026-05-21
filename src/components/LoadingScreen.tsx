// LoadingScreen.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const CompassSVG = () => (
  <svg viewBox="0 0 200 200" className="w-40 h-40 relative z-10">
    {/* Outer ring */}
    <circle cx="100" cy="100" r="90" fill="none" stroke="#B45309" strokeWidth="3" opacity="0.6"/>
    <circle cx="100" cy="100" r="85" fill="none" stroke="#FACC15" strokeWidth="1" opacity="0.4"/>
    {/* Cardinal marks */}
    {['N','E','S','W'].map((dir, i) => {
      const angle = i * 90;
      const rad = (angle - 90) * Math.PI / 180;
      const x = 100 + 70 * Math.cos(rad);
      const y = 100 + 70 * Math.sin(rad);
      return (
        <text key={dir} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
          fill={dir === 'N' ? '#FACC15' : '#CBD5E1'} fontSize="14" fontFamily="Cinzel" fontWeight="700">
          {dir}
        </text>
      );
    })}
    {/* Tick marks */}
    {Array.from({length: 36}, (_, i) => {
      const angle = i * 10;
      const rad = angle * Math.PI / 180;
      const inner = i % 9 === 0 ? 72 : i % 3 === 0 ? 75 : 78;
      return (
        <line key={i}
          x1={100 + inner * Math.cos(rad)} y1={100 + inner * Math.sin(rad)}
          x2={100 + 82 * Math.cos(rad)} y2={100 + 82 * Math.sin(rad)}
          stroke="#B45309" strokeWidth={i % 9 === 0 ? 2 : 1} opacity="0.6"/>
      );
    })}
    {/* Center decorative ring */}
    <circle cx="100" cy="100" r="12" fill="#071A2D" stroke="#FACC15" strokeWidth="2"/>
    <circle cx="100" cy="100" r="5" fill="#FACC15"/>
  </svg>
);

const NeedleSVG = () => (
  <svg viewBox="0 0 200 200" className="w-40 h-40 absolute inset-0">
    {/* North needle (gold) */}
    <polygon points="100,20 95,100 105,100" fill="#FACC15" opacity="0.95"/>
    {/* South needle (dark) */}
    <polygon points="100,180 95,100 105,100" fill="#3B2414" opacity="0.8"/>
    {/* Center */}
    <circle cx="100" cy="100" r="6" fill="#FACC15"/>
  </svg>
);

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-overlay"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Stars */}
          {Array.from({length: 60}, (_, i) => (
            <motion.div key={i} className="star absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 70}%`,
                width: Math.random() > 0.7 ? '3px' : '2px',
                height: Math.random() > 0.7 ? '3px' : '2px',
              }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}

          {/* Ocean mist */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-64 mist"
            style={{ background: 'linear-gradient(to top, rgba(7,26,45,0.8), transparent)' }}
          />

          {/* Compass */}
          <div className="relative mb-10">
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.2) 0%, transparent 70%)' }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
              <CompassSVG />
            </motion.div>
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: -360 + 40 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <NeedleSVG />
            </motion.div>
          </div>

          {/* Text */}
          <motion.h1
            className="font-cinzel text-3xl md:text-4xl text-gold-gradient gold-glow-text mb-3 tracking-widest"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Preparing the Voyage...
          </motion.h1>

          <motion.p
            className="font-crimson text-muted text-lg italic mb-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Charting the course ahead
          </motion.p>

          {/* Progress bar */}
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #B45309, #FACC15)' }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-muted text-xs mt-2 font-cinzel tracking-widest">{Math.round(Math.min(progress, 100))}%</p>

          {/* Waves at bottom */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height: '80px' }}>
            <div className="wave wave2" style={{ height: '80px' }} />
            <div className="wave wave3" style={{ height: '80px' }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
