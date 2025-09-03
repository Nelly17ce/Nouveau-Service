export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h4 className="text-xl font-bold text-green-500 mb-4">Allello</h4>
          <p className="text-gray-400">Le réseau social qui rend tes moments plus fun !</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2">
            <li><a href="#hero" className="hover:text-green-500">Accueil</a></li>
            <li><a href="#features" className="hover:text-green-500">Fonctionnalités</a></li>
            <li><a href="#contact" className="hover:text-green-500">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact</h4>
          <p>Email : infoasisarl02@allelo.com</p>
          <p>Téléphone : +226 56222301</p>
          <p>Kalgonin à 190 metres de ARMA Market</p>
         </div>
      </div>
     
    </footer>
  );
}
