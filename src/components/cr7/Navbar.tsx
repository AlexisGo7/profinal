"use client";

import { FC, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const sections = [
  { label: "Estadísticas", id: "stats" },
  { label: "Clubes", id: "clubs" },
  { label: "Trofeos", id: "trophies" },
  { label: "Récords", id: "records" },
  { label: "Galería", id: "gallery" },
  { label: "Frase", id: "quote" },
];

const Navbar: FC = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Mostrar/ocultar navbar según scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShow(false); // scrolleando hacia abajo, ocultar
      } else {
        setShow(true); // scrolleando hacia arriba, mostrar
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Scroll suave hacia sección
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    const navbarHeight = 60; // ajusta según altura real
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed w-full bg-black/50 backdrop-blur-md z-50 shadow-lg"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-6">
            <h1 className="text-xl font-bold text-yellow-400">CR7 Tribute</h1>
            <ul className="flex space-x-4 text-yellow-300 font-medium text-sm">
              {sections.map((sec, i) => (
                <motion.li
                  key={i}
                  whileHover={{ scale: 1.2, color: "#FFD700" }}
                  className="cursor-pointer"
                  onClick={() => scrollToSection(sec.id)}
                >
                  {sec.label}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default Navbar;
