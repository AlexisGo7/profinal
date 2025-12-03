"use client";

import { FC } from "react";
import { motion } from "framer-motion";

const Quote: FC = () => {
  return (
    <section id="quote" className="text-center py-20 bg-card/50 border border-primary/20 rounded-xl shadow-xl">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-primary mb-4"
      >
        &quot;Trabajo duro vence al talento, cuando el talento no trabaja duro.&quot;
      </motion.h2>
      <p className="opacity-80">— Cristiano Ronaldo</p>
    </section>
  );
};

export default Quote;
