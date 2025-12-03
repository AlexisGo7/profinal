"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const gallery: string[] = [
  "/iconic1.avif",
  "/iconic2.webp",
  "/iconic3.webp",
  "/iconic4.webp",
  "/iconic5.jpg",
  "/iconic6.jpeg",
];

export default function Gallery() {
  return (
    <section id="gallery">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">
        Galería de la Carrera
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {gallery.map((g, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 120 }}
            className="
              group relative w-full h-64 rounded-xl overflow-hidden
              border border-yellow-400/60 shadow-lg
              hover:scale-[1.05] transition duration-700
            "
          >
            {/* Imagen */}
            <Image
              src={g}
              alt={`CR7 ${i + 1}`}
              fill
              className="
                object-cover transition-transform duration-700
                group-hover:scale-110
              "
            />

            {/* Glow dorado alrededor */}
            <div
              className="
                pointer-events-none absolute inset-0 rounded-xl
                shadow-[0_0_45px_12px_rgba(255,215,0,0.35)]
                opacity-0 group-hover:opacity-100 transition duration-700
              "
            />

            {/* Borde dorado animado */}
            <div
              className="
                pointer-events-none absolute inset-0 rounded-xl
                bg-gradient-to-r from-yellow-300 via-transparent to-yellow-400
                opacity-0 group-hover:opacity-100
                blur-[3px] animate-pulse
              "
            />

            {/* Shine diagonal en movimiento */}
            <div
              className="
                pointer-events-none absolute inset-0
                bg-gradient-to-br from-transparent via-yellow-300/40 to-transparent
                translate-x-[-150%] group-hover:translate-x-[150%]
                transition-transform duration-[1500ms] ease-out
                rotate-12
              "
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
