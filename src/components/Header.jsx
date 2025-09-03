import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 bg-white shadow-lg z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold ">
          <img 
         src="/ns_logo.jpg" 
         alt="Logo NS"
        className="w-32 h-32 object-contain"/>
        </h1>
    
        <nav className="hidden md:flex gap-8 text-lg">
          <a href="#hero" className="hover:text-red">Accueil</a>
          <a href="#features" className="hover:text-red">Fonctionnalités</a>
          <a href="#contact" className="hover:text-red">Contact</a>
        </nav>

        <button className="hidden md:block bg-red text-white px-6 py-2 rounded-xl hover:bg-white hover:text-black hover:border-red transition">
          Télécharger
        </button>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white px-6 py-4 space-y-4 shadow-lg"
        >
          <a href="#hero" className="block hover:text-red">Accueil</a>
          <a href="#features" className="block hover:text-red">Fonctionnalités</a>
          <a href="#contact" className="block hover:text-red">Contact</a>
          <button className="w-full bg-red text-white py-2 rounded-xl hover:bg-white hover:text-black hover:border-red transition ">
            Télécharger
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}
