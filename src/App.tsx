import Header from './sections/Header';
import Hero from './sections/Hero';
import Mision from './sections/Mision';
import Servicios from './sections/Servicios';
import Instalaciones from './sections/Instalaciones';
import Testimonios from './sections/Testimonios';
import Contacto from './sections/Contacto';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-crema">
      <Header />
      <main>
        <Hero />
        <Mision />
        <Servicios />
        <Instalaciones />
        <Testimonios />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}

export default App;
