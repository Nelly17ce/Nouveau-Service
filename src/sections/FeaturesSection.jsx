import { motion } from "framer-motion";
import { Camera, Flame, Gamepad2 } from "lucide-react"; // ✅ icônes modernes

export default function FeaturesSection() {
  const features = [
    { icon: <Camera className="w-10 h-10 text-green-500" />, title: "Postes", desc: "Partage tes photos et vidéos." },
    { icon: <Gamepad2 className="w-10 h-10 text-green-500" />, title: "Jeux", desc: "Découvre des mini-jeux exclusifs." },
    { icon: <Flame className="w-10 h-10 text-green-500" />, title: "Challenges", desc: "Participe à des défis fun." },
  ];

  return (
    <section id="features" className="py-20 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-10">Nos Fonctionnalités</h3>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="p-6 shadow-lg rounded-2xl hover:shadow-2xl transition"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
