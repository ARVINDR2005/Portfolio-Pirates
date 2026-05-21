// Languages.tsx – Compass-style circular progress indicators
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { languages } from '../data/portfolioData';
import { GiCompass } from 'react-icons/gi';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface CircularProgressProps {
  proficiency: number;
  color: string;
  size?: number;
}

const CircularProgress = ({ proficiency, color, size = 140 }: CircularProgressProps) => {
  const ref = useRef<SVGCircleElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (inView && !animated) {
      setAnimated(true);
    }
  }, [inView, animated]);

  const strokeDash = animated
    ? CIRCUMFERENCE - (proficiency / 100) * CIRCUMFERENCE
    : CIRCUMFERENCE;

  return (
    <div ref={containerRef} className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        className="circular-progress"
      >
        {/* Background circle */}
        <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        {/* Compass decorative ticks */}
        {Array.from({ length: 36 }, (_, i) => {
          const angle = i * 10 * Math.PI / 180;
          const inner = i % 9 === 0 ? 44 : 47;
          const outer = 53;
          return (
            <line key={i}
              x1={60 + inner * Math.cos(angle)} y1={60 + inner * Math.sin(angle)}
              x2={60 + outer * Math.cos(angle)} y2={60 + outer * Math.sin(angle)}
              stroke="rgba(250,204,21,0.15)" strokeWidth={i % 9 === 0 ? 2 : 1}
            />
          );
        })}
        {/* Progress arc */}
        <motion.circle
          ref={ref}
          cx="60" cy="60" r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: strokeDash }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
        {/* Percentage text */}
        <text x="60" y="56" textAnchor="middle" dominantBaseline="middle"
          fill={color} fontSize="20" fontFamily="Cinzel" fontWeight="700">
          {proficiency}
        </text>
        <text x="60" y="72" textAnchor="middle" dominantBaseline="middle"
          fill="rgba(203,213,225,0.6)" fontSize="9" fontFamily="Inter">
          %
        </text>
      </svg>
    </div>
  );
};

const Languages = () => {
  return (
    <section
      id="languages"
      className="relative py-20"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 50%, #020617 100%)' }}
    >
      <div className="container-fluid">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="compass-divider justify-center">
            <GiCompass className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Tongues of the Sea</h2>
          <p className="section-subheading mt-2">Languages spoken across the oceans</p>
        </motion.div>

        {/* Language cards */}
        <div className="flex flex-wrap justify-center gap-8">
          {languages.map((lang, i) => {
            const colors = ['#FACC15', '#2DD4BF', '#818CF8'];
            const color = colors[i % colors.length];

            return (
              <motion.div
                key={lang.name}
                className="parchment-card p-8 text-center flex flex-col items-center gap-4 w-52 group"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, boxShadow: `0 20px 50px ${color}22` }}
              >
                {/* Flag + Circular progress */}
                <div className="relative">
                  <CircularProgress proficiency={lang.proficiency} color={color} />
                  {/* Flag overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))' }}>
                      {lang.flag}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-cinzel font-bold text-base mb-1" style={{ color: '#F5E6C8' }}>
                    {lang.name}
                  </h3>
                  <p className="text-xs font-medium italic font-crimson" style={{ color }}>
                    {lang.level}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Languages;
