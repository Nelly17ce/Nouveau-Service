import React from "react";
import { motion } from "framer-motion";
import { Users, ShoppingCart, Gift } from "lucide-react"; // Icônes modernes

// Liste des fonctionnalités avec icônes
const features = [
  {
    title: "Mise en relation simplifiée",
    description:
      "Rencontrez des utilisateurs partageant vos centres d’intérêt, échangez des services ou produits, et bâtissez un réseau dynamique autour de vos besoins quotidiens.",
    icon: <Users className="w-10 h-10 text-red" />,
  },
  {
    title: "Achats intégrés et personnalisés",
    description:
      "Explorez une marketplace intuitive où chaque transaction est optimisée pour votre confort. Paiements sécurisés, recommandations intelligentes, et offres exclusives à portée de main.",
    icon: <ShoppingCart className="w-10 h-10 text-red" />,
  },
  {
    title: "Récompenses en points crypto-like",
    description:
      "Chaque action compte : que vous achetiez, recommandiez ou interagissiez, vous accumulez des points numériques convertibles en avantages, réductions ou même en actifs numériques.",
    icon: <Gift className="w-10 h-10 text-red" />,
  },
];

// Variants pour l'animation Framer Motion
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Features() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Nos fonctionnalités
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
