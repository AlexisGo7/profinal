"use client";

import { motion } from "framer-motion";

interface Stat {
  label: string;
  value: string;
}

const stats: Stat[] = [
  { label: "Goles Oficiales", value: "954" },
  { label: "Asistencias", value: "259" },
  { label: "Partidos", value: "1298" },
  { label: "Títulos", value: "35" },
];

export default function Stats() {
  return (
    <section id="stats" className="scroll-mt-20">
      <h2 className="text-4xl font-bold text-center text-primary mb-12">
        Estadísticas Totales
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-7">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
            className="bg-card border border-primary/40 rounded-2xl p-6 text-center shadow-lg hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-colors duration-300"
          >
            <p className="text-4xl font-extrabold">{stat.value}</p>
            <p className="mt-1 opacity-80">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
