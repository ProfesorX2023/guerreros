import { useState, useEffect } from 'react';
import { Phone, Clock, Menu, X, MapPin } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#servicios', label: 'Desintoxicación' },
    { href: '#fe', label: 'Fe y Recuperación' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      {/* Barra superior con información */}
      <div className={`bg-marron-terracota text-white py-1.5 transition-all duration-300 ${isScrolled ? 'hidden' : 'block'}`}>
        <div className="container mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amarillo-mostaza" />
              1a. Avenida 1-57, Zona 2, Ciudad de Guatemala
            </span>
          </div>
          <div className="flex items-center gap-4 mt-1 md:mt-0">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amarillo-mostaza" />
              Atención 24 Horas
            </span>
            <span className="hidden md:inline text-amarillo-mostaza">|</span>
            <span className="hidden md:block">Sí hay una Solución</span>
          </div>
        </div>
      </div>

      {/* Navbar principal */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#inicio" 
            onClick={(e) => { e.preventDefault(); scrollToSection('#inicio'); }}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/logo-guerreros.png"
                alt="Guerreros de Cristo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className={`font-mission font-bold text-sm md:text-base leading-tight transition-colors duration-300 ${
                isScrolled ? 'text-marron-terracota' : 'text-marron-terracota'
              }`}>
                Guerreros de Cristo
              </h1>
              <p className={`text-xs transition-colors duration-300 ${
                isScrolled ? 'text-azul-cielo' : 'text-azul-cielo'
              }`}>
                Sí hay una Solución
              </p>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  isScrolled
                    ? 'text-marron-terracota hover:bg-amarillo-mostaza/20 hover:text-marron-terracota'
                    : 'text-marron-terracota hover:bg-white/30 hover:text-marron-terracota'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA y Badge */}
          <div className="hidden lg:flex items-center gap-3">
            <span className="badge-24h text-xs">
              <Clock className="w-3.5 h-3.5" />
              24 Horas
            </span>
            <a
              href="tel:57295689"
              className="btn-cta text-sm py-2.5 px-4"
            >
              <Phone className="w-4 h-4" />
              5729 5689
            </a>
          </div>

          {/* Botón menú móvil */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-marron-terracota' : 'text-marron-terracota'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
              className="px-4 py-3 rounded-lg font-medium text-marron-terracota hover:bg-amarillo-mostaza/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
            <span className="badge-24h w-fit">
              <Clock className="w-4 h-4" />
              Atención 24 Horas
            </span>
            <a href="tel:57295689" className="btn-cta">
              <Phone className="w-5 h-5" />
              Llamar Ahora: 5729 5689
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
