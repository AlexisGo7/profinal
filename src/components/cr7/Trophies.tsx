"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Trophy {
  title: string;
  img: string;
}

const trophies: Trophy[] = [
  { title: "5× Balón de Oro", img: "/cr7b.jpg" },
  { title: "5× Champions League", img: "/cr7ch.jpg" },
  { title: "Eurocopa 2016", img: "/cr7n.jpeg" },
  { title: "Nations League 2019", img: "/cr7w.jpg" },
];

export default function Trophies() {
  return (
    <section id="trophies" className="py-16 px-4 md:px-12">
      <h2 className="text-4xl font-bold text-center text-primary mb-12">
        Trofeos Más Importantes
      </h2>
      <div className="grid md:grid-cols-4 gap-10">
        {trophies.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 120 }}
            className="relative group bg-card p-5 rounded-2xl border border-primary/40 shadow-xl 
                       hover:border-amber-400 hover:shadow-2xl hover:scale-[1.03] 
                       transition duration-300 overflow-hidden text-center"
          >
            {/* Glow dorado animado */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none 
                            opacity-0 group-hover:opacity-50 transition duration-300 
                            bg-gradient-to-t from-yellow-400 via-transparent to-yellow-400 
                            blur-3xl mix-blend-screen"></div>

            {/* Imagen */}
            <div className="relative w-full h-40 mb-3">
              <Image src={t.img} alt={t.title} fill className="object-contain" />
            </div>

            {/* Título del trofeo */}
            <p className="mt-3 text-lg font-semibold text-primary">{t.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
