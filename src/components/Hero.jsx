import { motion } from 'motion/react';
import { Parallax } from 'react-scroll-parallax';
import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="inicio" className="hero section">
      <div className="hero__glow hero__glow--one" />
      <div className="hero__glow hero__glow--two" />
      <div className="container hero__content">
        <Parallax speed={-12}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Portafolio profesional
          </motion.p>
        </Parallax>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {profile.title}
        </motion.h1>

        <motion.p
          className="hero__summary"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {profile.summary}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a href="#proyectos" className="button button--primary">
            Ver proyectos
          </a>
          <a href="#contacto" className="button button--ghost">
            Hablemos
          </a>
        </motion.div>
      </div>
    </section>
  );
}
