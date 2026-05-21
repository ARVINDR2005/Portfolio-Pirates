// Experience.tsx – Ship voyage timeline
import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';
import { GiCompass, GiShipWheel, GiAnchor } from 'react-icons/gi';
import { FiCalendar, FiBriefcase } from 'react-icons/fi';

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative section-padding"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 50%, #020617 100%)' }}
    >
      <div className="container-fluid">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="compass-divider justify-center">
            <GiShipWheel className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">The Voyage Log</h2>
          <p className="section-subheading mt-2">Ports of call on the professional seas</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Animated SVG path line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
            <motion.div
              className="timeline-line w-full h-full"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            {/* Animated dotted overlay */}
            <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
              <line
                x1="0" y1="0" x2="0" y2="100%"
                stroke="#FACC15" strokeWidth="1" strokeDasharray="6 6" opacity="0.4"
                className="map-path"
              />
            </svg>
          </div>

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              className={`relative flex gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10" style={{ top: '1.75rem' }}>
                <motion.div
                  className="timeline-dot flex items-center justify-center"
                  whileHover={{ scale: 1.5 }}
                >
                  <GiCompass className="text-xs" style={{ color: '#020617' }} />
                </motion.div>
              </div>

              {/* Card */}
              <div className={`ml-16 md:ml-0 flex-1 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  className="parchment-card p-6 group"
                  whileHover={{ y: -5, boxShadow: '0 15px 50px rgba(250,204,21,0.15)' }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Status badge */}
                  {exp.type === 'current' && (
                    <div className="inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-full text-xs font-bold font-cinzel tracking-wide"
                      style={{ background: 'rgba(45,212,191,0.1)', border: '1px solid rgba(45,212,191,0.3)', color: '#2DD4BF' }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                      Currently Sailing
                    </div>
                  )}

                  <h3 className="font-cinzel font-bold text-lg mb-1 text-gold-gradient">
                    {exp.company}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <FiBriefcase style={{ color: '#2DD4BF' }} />
                    <span className="font-crimson text-base italic" style={{ color: '#2DD4BF' }}>
                      {exp.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-4 text-xs" style={{ color: '#94A3B8' }}>
                    <FiCalendar />
                    {exp.duration}
                  </div>

                  <p className="font-crimson text-base leading-relaxed mb-5" style={{ color: '#CBD5E1' }}>
                    {exp.description}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}

          {/* End anchor */}
          <div className="flex justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <GiAnchor className="text-4xl" style={{ color: '#B45309', opacity: 0.6 }} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
