import { motion } from 'motion/react';
import { services } from '../data/portfolio';

export default function Experience() {
  return (
    <section className="section section--alt">
      <div className="container">
        <p className="eyebrow">Servicios</p>
        <h2>Cómo puedes presentarte ante clientes y reclutadores</h2>
        <div className="cards-grid cards-grid--compact">
          {services.map((service, index) => (
            <motion.div
              key={service}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <h3>{service}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
