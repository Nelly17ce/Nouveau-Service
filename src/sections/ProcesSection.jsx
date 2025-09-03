import React from "react";
import { motion } from "framer-motion";
import { Download, UserPlus, Users, ShoppingBag, Award, History } from "lucide-react";

const steps = [
  {
   
    title: "Téléchargement",
    description: "Téléchargez l’application sur votre appareil.",
    icon: <Download className="w-8 h-8 text-red" />,
  },
  {
   
    title: "Inscription",
    description: "Créez facilement votre compte en quelques clics.",
    icon: <UserPlus className="w-8 h-8 text-red" />,
  },
  {
    title: "Mise en relation",
    description: "Connectez-vous avec d'autres utilisateurs selon vos besoins.",
    icon: <Users className="w-8 h-8 text-red" />,
  },
  {
   
    title: "Marketplace",
    description: "Explorez et achetez dans une marketplace intuitive.",
    icon: <ShoppingBag className="w-8 h-8 text-red" />,
  },
  {
    
    title: "Système de Récompenses",
    description: "Accumulez des points et profitez d'avantages exclusifs.",
    icon: <Award className="w-8 h-8 text-red" />,
  },

];

const stepVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
  }),
};

export default function ProcessSteps() {
  return (
   <section className="py-16 bg-black tex-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          Process
        </h2>
        <div className="space-y-8">
          {steps.map((step, index) => (
           <motion.div
       key={step.title}
       custom={index}
       initial={{ opacity: 0, y: 40 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true}}
       variants={stepVariants}
       whileTap={{ scale: 0.3 }} 
       whileHover={{ scale: 1.05 }}   
       transition={{ duration: 0.2, delay: step.title * 0.2 }} 
       className="flex items-start gap-6 bg-white p-6 rounded-2xl shadow-lg border-2 cursor-pointer transition-transform duration-300"
     >

  <div className="flex-shrink-0">{step.icon}</div>
  <div>
    <h3 className="text-xl font-semibold">{step.title}</h3>
    <p className="text-gray-600 mt-1">{step.description}</p>
  </div>
</motion.div>

          ))}
        </div>
      </div>
    </section>
  );
}