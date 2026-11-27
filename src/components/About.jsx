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
          <h2>Aplicaciones que conectan los procesos de un negocio.</h2>
        </motion.div>
        <motion.div
          className="card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p>
            Trabajo en aplicaciones que reúnen operaciones comerciales, datos e interfaces web.
            En Sumeki desarrollo flujos de ventas, inventario y tesorería con Laravel y PostgreSQL.
          </p>
          <p>
            Me interesa que los datos sigan siendo consistentes cuando una operación se repite,
            cambia un precio o se revierte un movimiento. También desarrollo interfaces con React y Flutter.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
