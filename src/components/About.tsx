// About.tsx – Parchment scroll styled about section
import { motion } from 'framer-motion';
import { personalInfo, education } from '../data/portfolioData';
import { GiCompass, GiScrollUnfurled, GiAnchor } from 'react-icons/gi';
import { FiMapPin, FiCalendar, FiAward } from 'react-icons/fi';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <section
      id="about"
      className="relative section-padding map-texture"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 50%, #020617 100%)' }}
    >
      {/* Section heading */}
      <div className="container-fluid">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <div className="compass-divider justify-center">
            <GiCompass className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">The Captain's Tale</h2>
          <p className="section-subheading mt-2">A story of curiosity, code, and courage</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Bio card */}
          <motion.div
            className="parchment-card p-8 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Decorative corner */}
            <div className="absolute top-4 left-4 opacity-20">
              <GiScrollUnfurled className="text-4xl" style={{ color: '#FACC15' }} />
            </div>
            <div className="absolute bottom-4 right-4 opacity-20">
              <GiAnchor className="text-3xl" style={{ color: '#FACC15' }} />
            </div>

            <h3 className="font-cinzel text-xl mb-5 text-gold-gradient flex items-center gap-2">
              <GiCompass className="text-2xl" style={{ color: '#FACC15' }} />
              About Me
            </h3>

            <p className="font-crimson text-lg leading-relaxed mb-6" style={{ color: '#CBD5E1' }}>
              {personalInfo.about}
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[
                { icon: <FiMapPin />, label: 'Location', value: 'Erode, Tamil Nadu' },
                { icon: <FiCalendar />, label: 'Status', value: 'B.E. CSE (2023–27)' },
                { icon: <FiAward />, label: 'GPA', value: '7.81 / 10' },
                { icon: <GiCompass className="text-base" />, label: 'Focus', value: 'AI/ML & Full Stack' },
              ].map(item => (
                <div key={item.label}
                  className="p-3 rounded-lg"
                  style={{ background: 'rgba(250,204,21,0.05)', border: '1px solid rgba(250,204,21,0.1)' }}
                >
                  <div className="flex items-center gap-1.5 text-yellow-400 text-sm mb-1">
                    {item.icon}
                    <span className="font-cinzel text-xs tracking-wide">{item.label}</span>
                  </div>
                  <p className="text-sm font-medium" style={{ color: '#CBD5E1' }}>{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side: Education card + traits */}
          <div className="space-y-6">
            {/* Education highlight */}
            <motion.div
              className="parchment-card p-7"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h3 className="font-cinzel text-xl mb-5 text-gold-gradient flex items-center gap-2">
                <FiAward style={{ color: '#FACC15' }} />
                Education Voyage
              </h3>
              <div className="space-y-4">
                {education.map((edu, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-4 p-4 rounded-lg group"
                    style={{ background: 'rgba(250,204,21,0.04)', border: '1px solid rgba(250,204,21,0.08)' }}
                    whileHover={{ borderColor: 'rgba(250,204,21,0.3)', background: 'rgba(250,204,21,0.07)' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      >
                        <GiCompass className="text-2xl" style={{ color: '#FACC15' }} />
                      </motion.div>
                    </div>
                    <div>
                      <h4 className="font-cinzel font-semibold text-sm tracking-wide" style={{ color: '#F5E6C8' }}>
                        {edu.institution}
                      </h4>
                      <p className="font-crimson text-sm italic mt-0.5" style={{ color: '#2DD4BF' }}>
                        {edu.degree}
                      </p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs" style={{ color: '#94A3B8' }}>
                          <FiCalendar className="inline mr-1" />{edu.duration}
                        </span>
                        {edu.gpa && (
                          <span className="text-xs font-semibold" style={{ color: '#FACC15' }}>
                            GPA: {edu.gpa}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Traits / strengths */}
            <motion.div
              className="parchment-card p-7"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3 className="font-cinzel text-xl mb-5 text-gold-gradient">Crew Strengths</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Problem Solver', 'Fast Learner', 'Team Leader', 'AI Enthusiast',
                  'Hackathon Competitor', 'IoT Developer', 'Open Source', 'Communicator',
                ].map(trait => (
                  <motion.span
                    key={trait}
                    className="tech-pill cursor-default"
                    whileHover={{ scale: 1.08, background: 'rgba(250,204,21,0.15)' }}
                    data-hover
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '80px' }}>
        <div className="wave wave2" style={{ height: '80px' }} />
      </div>
    </section>
  );
};

export default About;
