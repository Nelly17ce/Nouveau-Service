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
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Le réseau social nouvelle génération 
          </h2>
          <p className="text-lg md:text-xl mb-6 text-gray-300">
            Partage tes moments, participe à des challenges fun et découvre des mini-jeux exclusifs.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-green-500 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-green-600"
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
            className="rounded-3xl shadow-2xl border-4 border-black"
          />
        </motion.div>
      </div>
    </section>
  );
}
