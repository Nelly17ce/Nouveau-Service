import { motion } from "framer-motion";
import { Music, MonitorPlay, Gamepad2 } from "lucide-react";

export default function PartnersSection() {
  const partners = [
    { name: "Spotify", icon: <Music className="w-12 h-12 text-gray-400 group-hover:text-green-500 transition" /> },
    { name: "Netflix", icon: <MonitorPlay className="w-12 h-12 text-gray-400 group-hover:text-red-500 transition" /> },
    { name: "Xbox", icon: <Gamepad2 className="w-12 h-12 text-gray-400 group-hover:text-green-600 transition" /> },
  ];

  return (
    <section className="py-20 bg-white text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6"
      >
        <h3 className="text-3xl font-bold mb-12">Nos Partenaires</h3>
        <div className="flex flex-wrap justify-center gap-16">
          {partners.map((partner, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group"
            >
              {partner.icon}
              <span className="mt-3 text-lg font-medium text-gray-600 group-hover:text-black transition">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
