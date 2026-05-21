// Skills.tsx – Treasure-map styled skill cards
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { GiCompass, GiTreasureMap } from 'react-icons/gi';
import {
  FaCode, FaReact, FaServer, FaBrain, FaMicrochip, FaTools,
} from 'react-icons/fa';

const iconMap: Record<string, React.ReactNode> = {
  FaCode: <FaCode />,
  FaReact: <FaReact />,
  FaServer: <FaServer />,
  FaBrain: <FaBrain />,
  FaMicrochip: <FaMicrochip />,
  FaTools: <FaTools />,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 15 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

interface SkillBarProps {
  name: string;
  level: number;
  delay: number;
}

const SkillBar = ({ name, level, delay }: SkillBarProps) => (
  <div className="mb-3">
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-xs font-medium tracking-wide" style={{ color: '#CBD5E1' }}>{name}</span>
      <span className="text-xs font-bold" style={{ color: '#FACC15' }}>{level}%</span>
    </div>
    <div className="skill-bar-track">
      <motion.div
        className="skill-bar-fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay, ease: 'easeOut' }}
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative section-padding"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 40%, #020617 100%)' }}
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
            <GiTreasureMap className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Treasure Map of Skills</h2>
          <p className="section-subheading mt-2">Weapons forged on the seas of learning</p>
        </motion.div>

        {/* Skills grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((category, catIdx) => (
            <motion.div
              key={category.category}
              variants={cardVariants}
              className="parchment-card p-6 group treasure-card"
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                rotateY: 3,
                rotateX: -3,
                y: -8,
                boxShadow: '0 20px 60px rgba(250,204,21,0.2), 0 0 40px rgba(250,204,21,0.1)',
                borderColor: 'rgba(250,204,21,0.4)',
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-5 pb-3"
                style={{ borderBottom: '1px solid rgba(250,204,21,0.15)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ background: 'rgba(250,204,21,0.1)', color: '#FACC15', border: '1px solid rgba(250,204,21,0.2)' }}>
                  {iconMap[category.icon]}
                </div>
                <h3 className="font-cinzel font-semibold text-sm tracking-wide" style={{ color: '#F5E6C8' }}>
                  {category.category}
                </h3>
                <div className="ml-auto opacity-30 group-hover:opacity-60 transition-opacity">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <GiCompass className="text-xl" style={{ color: '#FACC15' }} />
                  </motion.div>
                </div>
              </div>

              {/* Skill bars */}
              <div>
                {category.items.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIdx * 0.1 + i * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating compass decoration */}
      <motion.div
        className="absolute top-20 right-8 opacity-5 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <GiCompass className="text-[200px]" style={{ color: '#FACC15' }} />
      </motion.div>
    </section>
  );
};

export default Skills;
