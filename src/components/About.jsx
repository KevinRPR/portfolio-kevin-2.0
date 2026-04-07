import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container grid-two">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Sobre mí</p>
          <h2>Construyo sistemas útiles, escalables y orientados al negocio.</h2>
        </motion.div>
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p>
            Este portafolio está preparado para mostrar tu experiencia en desarrollo full stack,
            consultoría tecnológica, bases de datos, automatización y arquitectura de software.
          </p>
          <p>
            Reemplaza estos textos por tu historia, tus logros, sectores en los que has trabajado
            y el tipo de proyectos que quieres atraer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
