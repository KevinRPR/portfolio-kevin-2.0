import { motion } from 'motion/react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="container">
        <motion.div
          className="contact-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Contacto</p>
          <h2>Deja aquí tus datos reales y convierte esta base en tu portafolio final.</h2>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <FaEnvelope />
              <span>{profile.email}</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <FaGithub />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
