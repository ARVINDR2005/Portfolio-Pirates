// Achievements.tsx – "Captain's Log" achievement timeline
import { motion } from 'framer-motion';
import { achievements } from '../data/portfolioData';
import { GiScrollUnfurled, GiCompass } from 'react-icons/gi';

const Achievements = () => {
  return (
    <section
      id="achievements"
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
            <GiScrollUnfurled className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Captain's Log</h2>
          <p className="section-subheading mt-2">Battles won on the shores of innovation</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-8 w-px">
            <motion.div
              className="timeline-line w-full h-full"
              initial={{ scaleY: 0, originY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
            {/* Dotted overlay */}
            <svg className="absolute inset-0 w-px h-full overflow-visible">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="#FACC15"
                strokeWidth="1" strokeDasharray="6 6" opacity="0.3" className="map-path" />
            </svg>
          </div>

          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              className="relative flex gap-6 mb-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              {/* Icon / Dot */}
              <div className="relative z-10 flex-shrink-0 w-16 flex justify-center pt-3">
                <motion.div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                  style={{
                    background: `rgba(${ach.color === '#FACC15' ? '250,204,21' : ach.color === '#CBD5E1' ? '203,213,225' : '180,83,9'}, 0.1)`,
                    border: `2px solid ${ach.color}44`,
                    boxShadow: `0 0 20px ${ach.color}33`,
                  }}
                  whileHover={{ scale: 1.2, boxShadow: `0 0 30px ${ach.color}66` }}
                >
                  {ach.icon}
                </motion.div>
              </div>

              {/* Card */}
              <motion.div
                className="flex-1 parchment-card p-5 group"
                whileHover={{ y: -4, borderColor: `${ach.color}44`, boxShadow: `0 15px 40px ${ach.color}22` }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between mb-1.5 flex-wrap gap-2">
                  <h3 className="font-cinzel font-bold text-base" style={{ color: '#F5E6C8' }}>
                    {ach.title}
                  </h3>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full font-cinzel"
                    style={{ background: `${ach.color}1A`, color: ach.color, border: `1px solid ${ach.color}33` }}>
                    {ach.year}
                  </span>
                </div>
                <p className="font-crimson text-lg font-semibold italic mb-1" style={{ color: ach.color }}>
                  {ach.award}
                </p>
                <p className="text-sm" style={{ color: '#94A3B8' }}>{ach.detail}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background compass */}
      <motion.div
        className="absolute left-8 top-24 opacity-4 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <GiCompass className="text-[200px]" style={{ color: '#B45309', opacity: 0.04 }} />
      </motion.div>
    </section>
  );
};

export default Achievements;
