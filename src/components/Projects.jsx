import { motion } from 'motion/react';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <p className="eyebrow">Proyectos</p>
        <h2>Base lista para destacar tus casos de trabajo</h2>
        <div className="cards-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="card project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
