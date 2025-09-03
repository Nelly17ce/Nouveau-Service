import { motion } from "framer-motion";
import mockup from "../assets/mockup-phone.png";

export default function Hero() {
  return (
    <section id="hero" className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-red">
            NouveauService 
          </h2>
          <p className="text-lg md:text-xl mb-6 text-white">
           c'est un écosystème  qui vous permet de vous 
           <span className="text-lg md:text-xl mb-6 text-red"> connecter, acheter et gagner </span>tout cela dans une seule interface fluide et sécurisée.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-red px-8 py-3 rounded-xl text-lg font-semibold hover:bg-white hover:text-black hover:border-red transition "
          >
            Télécharger 
          </motion.button>
        </motion.div>

        <motion.div
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center"
>
  <img
    src={mockup}
    alt="Mockup application"
    className="rounded-3xl shadow-2xl border-4 border-black w-4/5 max-w-lg md:w-2/3 lg:w-1/2 h-auto"
  />
</motion.div>


      </div>
    </section>
  );
}
