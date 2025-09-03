import { motion } from "framer-motion";
import { Download, Users, PartyPopper } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      icon: <Download className="w-10 h-10 text-green-400" />,
      title: "Téléchargez l'application",
      desc: "Créez facilement votre compte en quelques secondes.",
    },
    {
      icon: <PartyPopper className="w-10 h-10 text-green-400" />,
      title: "Participez aux activités",
      desc: "Publiez des posts, rejoignez des challenges et découvrez des jeux.",
    },
    {
      icon: <Users className="w-10 h-10 text-green-400" />,
      title: "Connectez-vous à la communauté",
      desc: "Échangez, partagez et amusez-vous avec d'autres utilisateurs.",
    },
  ];

  return (
    <section className="py-20 bg-black text-white text-center">
      <h2 className="text-3xl font-bold mb-12">Notre Process</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-gray-900 hover:bg-gray-800 shadow-lg hover:shadow-2xl transition"
          >
            <div className="flex justify-center mb-4">{step.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-400">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
