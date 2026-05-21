// Education.tsx – Parchment certificate cards
import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';
import { GiCompass, GiScrollUnfurled } from 'react-icons/gi';
import { FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

const Education = () => {
  return (
    <section
      id="education"
      className="relative section-padding map-texture"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 50%, #020617 100%)' }}
    >
      <div className="container-fluid">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="compass-divider justify-center">
            <GiScrollUnfurled className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">The Ship's Registry</h2>
          <p className="section-subheading mt-2">Chartered courses of academic excellence</p>
        </motion.div>

        {/* Education cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <motion.div
                className="parchment-card p-8 h-full relative overflow-hidden group"
                whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(250,204,21,0.2)', borderColor: 'rgba(250,204,21,0.4)' }}
                transition={{ duration: 0.4 }}
              >
                {/* Certificate-style border decoration */}
                <div className="absolute top-3 left-3 right-3 bottom-3 rounded-lg pointer-events-none"
                  style={{ border: '1px solid rgba(250,204,21,0.08)' }} />
                <div className="absolute top-5 left-5 right-5 bottom-5 rounded-md pointer-events-none"
                  style={{ border: '1px dashed rgba(250,204,21,0.05)' }} />

                {/* Animated seal */}
                <motion.div
                  className="absolute top-4 right-4 opacity-20 group-hover:opacity-50 transition-opacity"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                >
                  <GiCompass className="text-5xl" style={{ color: '#FACC15' }} />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Institution */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                      style={{ background: 'rgba(250,204,21,0.08)', border: '1.5px solid rgba(250,204,21,0.2)' }}>
                      <GiScrollUnfurled className="text-xl" style={{ color: '#FACC15' }} />
                    </div>
                    <div>
                      <h3 className="font-cinzel font-bold text-base leading-snug" style={{ color: '#F5E6C8' }}>
                        {edu.institution}
                      </h3>
                      <p className="font-crimson text-sm italic mt-1" style={{ color: '#2DD4BF' }}>
                        {edu.degree}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mt-4 pt-4" style={{ borderTop: '1px solid rgba(250,204,21,0.1)' }}>
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8' }}>
                      <FiCalendar className="flex-shrink-0" style={{ color: '#FACC15' }} />
                      {edu.duration}
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#94A3B8' }}>
                      <FiMapPin className="flex-shrink-0" style={{ color: '#FACC15' }} />
                      {edu.location}
                    </div>
                    {edu.gpa && (
                      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#FACC15' }}>
                        <FiAward className="flex-shrink-0" />
                        GPA: {edu.gpa} / 10
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
