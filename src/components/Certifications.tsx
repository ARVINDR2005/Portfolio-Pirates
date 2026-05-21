// Certifications.tsx – Gold badge certification cards
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolioData';
import { GiCompass } from 'react-icons/gi';
import { FiAward, FiCalendar } from 'react-icons/fi';

const Certifications = () => {
  return (
    <section
      id="certifications"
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
            <FiAward className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Captain's Credentials</h2>
          <p className="section-subheading mt-2">Official seals of mastery</p>
        </motion.div>

        {/* Certification cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative group"
            >
              <div className="parchment-card p-8 text-center relative overflow-hidden w-72"
                style={{ boxShadow: '0 0 40px rgba(250,204,21,0.1)' }}>
                {/* Animated badge circle */}
                <div className="relative mx-auto mb-6 w-24 h-24">
                  {/* Rotating outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: '3px solid transparent', borderTopColor: '#FACC15', borderRightColor: '#B45309' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Inner badge */}
                  <div className="absolute inset-2 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #3B2414, #071A2D)', border: '2px solid rgba(250,204,21,0.3)' }}>
                    <span className="text-4xl">{cert.icon}</span>
                  </div>
                  {/* Shine sweep effect */}
                  <motion.div
                    className="absolute inset-2 rounded-full overflow-hidden"
                    style={{ background: 'transparent' }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)' }}
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                    />
                  </motion.div>
                </div>

                <h3 className="font-cinzel font-bold text-base mb-2 text-gold-gradient">
                  {cert.title}
                </h3>
                <p className="font-crimson text-sm italic mb-3" style={{ color: '#2DD4BF' }}>
                  {cert.issuer}
                </p>
                <div className="flex items-center justify-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
                  <FiCalendar style={{ color: '#FACC15' }} />
                  Valid: {cert.validity}
                </div>

                {/* Corner compass */}
                <motion.div
                  className="absolute top-3 right-3 opacity-20 group-hover:opacity-40 transition-opacity"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <GiCompass className="text-lg" style={{ color: '#FACC15' }} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
