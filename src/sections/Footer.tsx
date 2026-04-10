import { Phone, MapPin, Clock, Heart, Cross, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const servicios = [
    'Tratamiento de Alcoholismo',
    'Tratamiento de Drogadicción',
    'Consejería Espiritual',
    'Desintoxicación Segura',
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-marron-terracota overflow-hidden">
      {/* Patrón decorativo */}
      <div className="absolute inset-0 pattern-dots text-white opacity-[0.03]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amarillo-mostaza via-azul-cielo to-rojo-oscuro" />
      <div className="absolute top-10 right-10 w-32 h-32 border border-white/5 rounded-full" />
      <div className="absolute bottom-10 left-10 w-24 h-24 border border-white/5 rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Main footer content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Columna 1 - Logo y descripción */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center">
                <img
                  src="/logo-guerreros.png"
                  alt="Guerreros de Cristo"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <h3 className="font-mission font-bold text-white text-sm">
                  Guerreros de Cristo
                </h3>
                <p className="text-amarillo-mostaza text-xs">Sí hay una Solución</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Centro de recuperación y desintoxicación dedicado a rescatar vidas 
              a través de la fe y el amor de Dios.
            </p>
            <div className="flex items-center gap-2 text-amarillo-mostaza">
              <Heart className="w-4 h-4 fill-amarillo-mostaza" />
              <span className="text-sm">Con amor, servimos</span>
            </div>
          </div>

          {/* Columna 2 - Enlaces rápidos */}
          <div>
            <h4 className="font-mission font-bold text-white mb-6 flex items-center gap-2">
              <Cross className="w-4 h-4 text-amarillo-mostaza" />
              Enlaces Rápidos
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/70 hover:text-amarillo-mostaza transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-amarillo-mostaza rounded-full" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 - Servicios */}
          <div>
            <h4 className="font-mission font-bold text-white mb-6 flex items-center gap-2">
              <Cross className="w-4 h-4 text-azul-cielo" />
              Nuestros Servicios
            </h4>
            <ul className="space-y-3">
              {servicios.map((servicio, index) => (
                <li key={index}>
                  <span className="text-white/70 text-sm flex items-center gap-2">
                    <span className="w-1 h-1 bg-azul-cielo rounded-full" />
                    {servicio}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 - Contacto */}
          <div>
            <h4 className="font-mission font-bold text-white mb-6 flex items-center gap-2">
              <Cross className="w-4 h-4 text-rojo-oscuro" />
              Contáctanos
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:57295689"
                  className="flex items-center gap-3 text-white/70 hover:text-amarillo-mostaza transition-colors"
                >
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-white/50">Principal</p>
                    <p className="text-sm font-semibold">5729 5689</p>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Dirección</p>
                  <p className="text-sm">1a. Ave. 1-57, Zona 2</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Horario</p>
                  <p className="text-sm">24 Horas</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-mission text-white font-bold">
              Casa Guerreros de Cristo
            </p>
            <p className="text-white/60 text-sm">
              Recuperación y Desintoxicación. Sí hay una Solución.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/70 hover:bg-amarillo-mostaza hover:text-marron-terracota transition-all"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="mailto:info@guerrerosdecristo.org"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/70 hover:bg-amarillo-mostaza hover:text-marron-terracota transition-all"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pb-6 text-center">
          <p className="text-white/40 text-xs">
            © {currentYear} Casa Guerreros de Cristo. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs mt-1">
            Hecho con <Heart className="w-3 h-3 inline text-rojo-oscuro fill-rojo-oscuro" /> para servir
          </p>
        </div>
      </div>

      {/* Botón flotante de llamada */}
      <a
        href="tel:57295689"
        className="fixed bottom-6 right-6 w-14 h-14 bg-rojo-oscuro rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50 animate-pulse"
        aria-label="Llamar ahora"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>
    </footer>
  );
};

export default Footer;
