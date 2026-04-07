import { motion } from 'motion/react';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="habilidades" className="section section--alt">
      <div className="container">
        <p className="eyebrow">Habilidades</p>
        <h2>Tecnologías y áreas de trabajo</h2>
        <div className="pill-grid">
          {skills.map((skill, index) => (
            <motion.span
              key={skill}
              className="pill"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
