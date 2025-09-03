import Header from "./components/Header";
import Hero from "./sections/Hero";
import FeaturesSection from "./sections/FeaturesSection";
import ProcessSection from "./sections/ProcesSection";
import PartnersSection from "./sections/PartnersSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-black">
      <Header />
      <Hero />
      <FeaturesSection />
      <ProcessSection />
      <PartnersSection />
      <Footer />
    </div>
  );
}
