// Projects.tsx – "Treasure Projects" showcase
import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { GiOpenTreasureChest, GiCompass } from 'react-icons/gi';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

interface ProjectCardProps {
  project: typeof projects[0];
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const [hovered, setHovered] = useState(false);

  const categoryColors: Record<string, string> = {
    'AI/ML': '#FACC15',
    'Deep Learning': '#2DD4BF',
    'AI/NLP': '#818CF8',
    'IoT': '#F97316',
  };
  const catColor = categoryColors[project.category] || '#FACC15';

  return (
    <motion.div
      className="relative group"
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className="parchment-card h-full flex flex-col overflow-hidden cursor-default"
        animate={{
          y: hovered ? -10 : 0,
          boxShadow: hovered
            ? `0 25px 70px rgba(250,204,21,0.25), 0 0 50px rgba(250,204,21,0.1), inset 0 0 30px rgba(250,204,21,0.03)`
            : '0 0 0 rgba(0,0,0,0)',
          borderColor: hovered ? `${catColor}66` : 'rgba(250,204,21,0.2)',
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        {/* Treasure chest thumbnail area */}
        <div className="relative h-44 overflow-hidden"
          style={{ background: `linear-gradient(135deg, #3B2414 0%, #071A2D 50%, #3B2414 100%)` }}>
          {/* Decorative grid lines */}
          <div className="absolute inset-0 map-texture opacity-60" />

          {/* Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="text-7xl"
              animate={{ scale: hovered ? 1.15 : 1, y: hovered ? -5 : 0 }}
              transition={{ duration: 0.4 }}
            >
              {project.icon}
            </motion.div>
          </div>

          {/* Year badge */}
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-cinzel font-bold tracking-wide"
              style={{ background: 'rgba(7,26,45,0.85)', color: '#FACC15', border: '1px solid rgba(250,204,21,0.3)' }}>
              {project.year}
            </span>
          </div>

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-bold tracking-wide"
              style={{ background: 'rgba(7,26,45,0.85)', color: catColor, border: `1px solid ${catColor}44` }}>
              {project.category}
            </span>
          </div>

          {/* Hover glow overlay */}
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            style={{ background: `radial-gradient(circle at center, ${catColor}22 0%, transparent 70%)` }}
          />

          {/* Chest open effect */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1"
            animate={{ scaleX: hovered ? 1 : 0 }}
            style={{ background: `linear-gradient(90deg, transparent, ${catColor}, transparent)`, transformOrigin: 'center' }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Card body */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start gap-2 mb-3">
            <GiOpenTreasureChest className="flex-shrink-0 mt-0.5 text-xl" style={{ color: catColor }} />
            <h3 className="font-cinzel font-bold text-base leading-tight" style={{ color: '#F5E6C8' }}>
              {project.title}
            </h3>
          </div>

          <p className="font-crimson text-sm leading-relaxed mb-4 flex-1" style={{ color: '#94A3B8' }}>
            {project.description}
          </p>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map(t => (
              <span key={t} className="tech-pill">{t}</span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-auto pt-4" style={{ borderTop: '1px solid rgba(250,204,21,0.1)' }}>
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold py-2 px-4 rounded-lg flex-1 justify-center"
              style={{ background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.2)', color: '#FACC15' }}
              whileHover={{ background: 'rgba(250,204,21,0.15)', scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              data-hover
            >
              <FiGithub className="text-sm" />
              GitHub
            </motion.a>
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold py-2 px-4 rounded-lg flex-1 justify-center"
              style={{ background: 'rgba(45,212,191,0.06)', border: '1px solid rgba(45,212,191,0.2)', color: '#2DD4BF' }}
              whileHover={{ background: 'rgba(45,212,191,0.15)', scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              data-hover
            >
              <FiExternalLink className="text-sm" />
              Live Demo
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative section-padding map-texture"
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
            <GiOpenTreasureChest className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Treasure Projects</h2>
          <p className="section-subheading mt-2">Discoveries forged in the depths of innovation</p>
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid sm:grid-cols-2 xl:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>

        {/* Compass decoration */}
        <motion.div
          className="absolute right-12 top-24 opacity-5 pointer-events-none"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        >
          <GiCompass className="text-[250px]" style={{ color: '#FACC15' }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
