export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h4 className="text-xl font-bold text-red mb-4">Nouveau Service</h4>
          <p className="text-gray-400"> Une application qui permet de mettre en relation et faire des achats!</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Navigation</h4>
          <ul className="space-y-2">
            <li><a href="#hero" className="hover:text-red">Accueil</a></li>
            <li><a href="#features" className="hover:text-red">Fonctionnalités</a></li>
            <li><a href="#contact" className="hover:text-red">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact</h4>
          <p>Email : infoasisarl02@NouveauService.com</p>
          <p>Téléphone : +226 56222301</p>
          <p>Kalgonin à 190 metres de ARMA Market</p>
         </div>
      </div>
     
    </footer>
  );
}
