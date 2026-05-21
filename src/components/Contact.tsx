// Contact.tsx – "Send a Message Across the Sea" contact section
import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GiCompass, GiAnchor } from 'react-icons/gi';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheck } from 'react-icons/fi';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', message: '' });
  };

  const contactDetails = [
    { icon: <FiPhone />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <FiMail />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/arvind-r', href: personalInfo.linkedin },
    { icon: <FiGithub />, label: 'GitHub', value: 'github.com/arvind-r', href: personalInfo.github },
  ];

  return (
    <section
      id="contact"
      className="relative section-padding"
      style={{ background: 'linear-gradient(180deg, #020617 0%, #071A2D 40%, #020617 100%)' }}
    >
      {/* Waves at top */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '80px', transform: 'scaleY(-1)' }}>
        <div className="wave wave2" style={{ height: '80px' }} />
      </div>

      <div className="container-fluid relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="compass-divider justify-center">
            <GiAnchor className="text-2xl" style={{ color: '#FACC15' }} />
          </div>
          <h2 className="section-heading text-gold-gradient mt-2">Send a Message Across the Sea</h2>
          <p className="section-subheading mt-2">Cast your message into the waves — I'll catch it on the other shore</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="parchment-card p-8">
              <h3 className="font-cinzel font-bold text-lg mb-6 text-gold-gradient flex items-center gap-2">
                <GiCompass style={{ color: '#FACC15' }} />
                Message in a Bottle
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-cinzel tracking-widest mb-2" style={{ color: '#FACC15' }}>
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    placeholder="Captain, what's your name?"
                    className="form-input"
                    style={{
                      borderColor: focused === 'name' ? 'rgba(250,204,21,0.6)' : undefined,
                      boxShadow: focused === 'name' ? '0 0 20px rgba(250,204,21,0.15)' : undefined,
                    }}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-cinzel tracking-widest mb-2" style={{ color: '#FACC15' }}>
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    placeholder="your@email.com"
                    className="form-input"
                    style={{
                      borderColor: focused === 'email' ? 'rgba(250,204,21,0.6)' : undefined,
                      boxShadow: focused === 'email' ? '0 0 20px rgba(250,204,21,0.15)' : undefined,
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-cinzel tracking-widest mb-2" style={{ color: '#FACC15' }}>
                    YOUR MESSAGE
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    placeholder="What quest brings you to these shores?"
                    className="form-input resize-none"
                    style={{
                      borderColor: focused === 'message' ? 'rgba(250,204,21,0.6)' : undefined,
                      boxShadow: focused === 'message' ? '0 0 20px rgba(250,204,21,0.15)' : undefined,
                    }}
                  />
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  className="w-full btn-gold flex items-center justify-center gap-2 py-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-hover
                >
                  {submitted ? (
                    <>
                      <FiCheck className="text-lg" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend className="text-lg" />
                      Launch the Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            className="space-y-5 flex flex-col justify-center"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {/* Tagline */}
            <div className="parchment-card p-6 mb-2">
              <p className="font-crimson text-lg italic leading-relaxed" style={{ color: '#CBD5E1' }}>
                "Open to opportunities in AI/ML engineering, full stack development, 
                freelancing, hackathon collaborations, and research internships."
              </p>
              <div className="flex items-center gap-2 mt-3">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs font-cinzel tracking-wide" style={{ color: '#2DD4BF' }}>
                  Available for opportunities
                </span>
              </div>
            </div>

            {/* Contact links */}
            {contactDetails.map((detail, i) => (
              <motion.a
                key={detail.label}
                href={detail.href}
                target="_blank"
                rel="noopener noreferrer"
                className="parchment-card p-4 flex items-center gap-4 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -3, borderColor: 'rgba(250,204,21,0.4)', boxShadow: '0 10px 30px rgba(250,204,21,0.1)' }}
                data-hover
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'rgba(250,204,21,0.08)', color: '#FACC15', border: '1px solid rgba(250,204,21,0.2)' }}>
                  {detail.icon}
                </div>
                <div>
                  <p className="text-xs font-cinzel tracking-widest mb-0.5" style={{ color: '#94A3B8' }}>
                    {detail.label.toUpperCase()}
                  </p>
                  <p className="text-sm font-medium group-hover:text-yellow-400 transition-colors" style={{ color: '#CBD5E1' }}>
                    {detail.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating compass */}
      <motion.div
        className="absolute bottom-24 right-8 opacity-5 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <GiCompass className="text-[180px]" style={{ color: '#FACC15' }} />
      </motion.div>

      {/* Bottom waves */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '80px' }}>
        <div className="wave" style={{ height: '80px' }} />
        <div className="wave wave2" style={{ height: '80px' }} />
      </div>
    </section>
  );
};

export default Contact;
