"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Club {
  club: string;
  years: string;
  img: string;
}

const clubs: Club[] = [
  { club: "Sporting CP", years: "2002 - 2003", img: "/cr7sp.jpg" },
  { club: "Manchester United", years: "2003 - 2009 | 2021 - 2022", img: "/cr7m.jpg" },
  { club: "Real Madrid", years: "2009 - 2018", img: "/cr7l.jpg" },
  { club: "Juventus", years: "2018 - 2021", img: "/cr7j.webp" },
  { club: "Al Nassr", years: "2023 - Actualidad", img: "/cr7a.jpg" },
  { club: "Selección Portugal", years: "2003 - Actualidad", img: "/cr7p.avif" },
];

export default function Clubs() {
  return (
    <section id="clubs" className="py-16 px-4 md:px-12">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">
        Clubes de su Carrera
      </h2>
      <div className="grid md:grid-cols-3 gap-10">
        {clubs.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 120 }}
            className="relative group bg-card p-6 border border-primary/40 rounded-2xl shadow-xl 
                       hover:border-amber-400 hover:shadow-2xl hover:scale-[1.03] 
                       transition duration-300 overflow-hidden"
          >
            {/* Glow dorado animado */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none 
                            opacity-0 group-hover:opacity-50 transition duration-300 
                            bg-gradient-to-t from-yellow-400 via-transparent to-yellow-400 
                            blur-3xl mix-blend-screen"></div>

            {/* Imagen llena el card y se enfoca en la parte superior */}
            <div className="relative w-full aspect-[16/9] mb-4 rounded-xl overflow-hidden">
              <Image 
                src={c.img} 
                alt={c.club} 
                fill 
                className="object-cover object-top" 
                priority 
              />
            </div>

            {/* Información del club */}
            <h3 className="text-xl font-bold text-primary">{c.club}</h3>
            <p className="opacity-80">{c.years}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
