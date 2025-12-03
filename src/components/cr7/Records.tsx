"use client";

import { motion } from "framer-motion";

const records: string[] = [
  "Máximo goleador histórico en selecciones nacionales",
  "Jugador con más partidos internacionales en la historia del fútbol",
  "Máximo goleador de la UEFA Champions League",
  "Más apariciones en la Champions League",
  "Récord de goles en una temporada de Champions League: 17 goles",
  "Único jugador en marcar en tres finales distintas de la Champions League",
  "Único jugador en marcar en los seis partidos de una fase de grupos de la Champions League",
  "Goles en al menos cinco ediciones de la UEFA European Championship",
  "Máximo goleador en fases finales de Eurocopas para su selección",
  "Primer jugador masculino en lograr más de 800 goles oficiales en clubes + selección",
  "Goleador histórico con más temporadas anotando goles en competiciones top",
  "Más participaciones en equipos del año y reconocimientos UEFA / premios individuales",
  "Récords de goles, asistencias y consistencia tanto en clubes como en selección",
  "Logros en múltiples ligas nacionales con distintos clubes manteniendo nivel goleador alto",
  "Capacidad de romper récords en competencias de clubes y selecciones simultáneamente",
];

export default function Records() {
  return (
    <section id="records" className="scroll-mt-20 px-5 lg:px-20 py-16">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">
        Récords Mundiales
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {records.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 120 }}
            className="bg-card border border-primary/30 p-5 rounded-xl shadow-lg 
                       hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] 
                       transition-colors duration-300 cursor-pointer"
          >
            <p className="text-primary font-semibold">{r}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
