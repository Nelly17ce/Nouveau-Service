export default function Features() {
  return (
    <div  className="flex flex-col bg-gray-50 bg-white">
     
      <section id="A propos" className="flex flex-col lg:flex-row items-center justify-between px-6 py-12 md:px-16 lg:px-32 gap-8">
        <div className="lg:w-1/2">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">À propos de notre service</h1>
          <p className="text-gray-700 mb-6">
            Meca Shap, une application mobile
            innovante visant à optimiser le dépannage automobile en Afrique. Face à la croissance
            du parc automobile et aux défis d'accès aux services rapides, Meca Shap connecte les
            automobilistes en panne avec des garagistes locaux, offrant une solution digitale
            efficace et fiable. Cette documentation condense les aspects clés du projet, de sa
            vision stratégique à ses plans opérationnels et financiers, en passant par l'analyse de
            marché et les risques identifiés.
          </p>
        </div>

       
        <div className="lg:w-1/2">
          <img
            src="src/components/image/MECA-SHAP.jpg"
            alt="Garage illustration"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>
      </section>
    </div>
  );
}
