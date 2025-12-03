"use client";

import Image from "next/image";
import { FC } from "react";

const Header: FC = () => {
  return (
    <section className="relative w-full h-[420px] sm:h-[500px] md:h-[600px] flex items-end overflow-hidden">
      {/* Imagen de Cristiano (CORREGIDA: mantiene object-cover y añade object-top) */}
      <Image
        src="/Cr7.avif"
        alt="Cristiano Ronaldo"
        fill
        className="object-cover object-top opacity-90" // <-- ¡CAMBIO IMPORTANTE AQUÍ!
        priority
      />

      {/* Balón de Oro detrás del texto, siempre completo */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <Image
          src="/gold_ball.png" // reemplaza con tu imagen de balón dorado
          alt="Balón de Oro"
          fill
          className="object-contain max-w-[50%] max-h-[50%] opacity-30"
          priority
        />
      </div>

      {/* Caja de texto */}
      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-gradient-to-r from-yellow-400/40 via-yellow-300/30 to-yellow-500/30 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-yellow-400/50">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-yellow-400 tracking-wide drop-shadow-md">
          Cristiano Ronaldo
        </h1>
        <p className="text-md sm:text-lg md:text-xl text-foreground/90">
          Delantero • Leyenda del Fútbol Mundial
        </p>
      </div>
    </section>
  );
};

export default Header;