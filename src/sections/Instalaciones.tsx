import { MapPin, Star, Home, Heart, Shield, Sun } from 'lucide-react';

const Instalaciones = () => {
  const caracteristicas = [
    { icon: Home, label: 'Ambiente Familiar' },
    { icon: Shield, label: 'Seguridad 24/7' },
    { icon: Heart, label: 'Espacios de Oración' },
    { icon: Sun, label: 'Áreas de Descanso' },
  ];

  return (
    <section id="fe" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-crema via-white to-crema" />
      
      {/* Patrón decorativo */}
      <div className="absolute top-0 left-0 w-full h-32 pattern-dots text-marron-terracota opacity-[0.04]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-10 w-40 h-40 bg-amarillo-mostaza/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-azul-cielo/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-azul-cielo/20 rounded-full mb-4">
            <Home className="w-4 h-4 text-marron-terracota" />
            <span className="text-sm font-medium text-marron-terracota">Nuestras Instalaciones</span>
          </div>
          <h2 className="font-mission text-3xl md:text-4xl lg:text-5xl font-bold text-marron-terracota mb-6">
            Tu Refugio en la Zona 2
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Un ambiente seguro y familiar diseñado para tu tranquilidad y recuperación. 
            Espacios acogedores donde podrás encontrar paz y fortaleza.
          </p>
        </div>

        {/* Galería principal */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Imagen principal - Fachada */}
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/fachada-centro.jpg"
                alt="Fachada de Casa Guerreros de Cristo"
                className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay con información */}
              <div className="absolute inset-0 bg-gradient-to-t from-marron-terracota/80 via-transparent to-transparent" />
              
              {/* Badge de calificación */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-amarillo-mostaza fill-amarillo-mostaza" />
                  <span className="font-bold text-marron-terracota">5.0</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">En Google Maps</p>
              </div>

              {/* Texto en la parte inferior */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-2 text-white/90 mb-2">
                  <MapPin className="w-5 h-5 text-amarillo-mostaza" />
                  <span className="text-sm">1a. Avenida 1-57, Zona 2, Ciudad de Guatemala</span>
                </div>
                <p className="text-white font-mission text-xl font-bold">
                  RECUPERACIÓN Y DESINTOXICACIÓN
                </p>
              </div>
            </div>

            {/* Marco decorativo */}
            <div className="absolute -inset-3 border-2 border-amarillo-mostaza/30 rounded-3xl -z-10 transform rotate-1" />
          </div>

          {/* Imagen secundaria - Interior */}
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full">
              <img
                src="/instalaciones-interior.jpg"
                alt="Interior de Casa Guerreros de Cristo"
                className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-marron-terracota/70 via-transparent to-transparent" />
              
              {/* Contenido */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-mission text-xl font-bold mb-2">
                  Espacios de Sanación
                </p>
                <p className="text-white/80 text-sm">
                  Áreas diseñadas para la oración, la reflexión y el crecimiento espiritual
                </p>
              </div>
            </div>

            {/* Marco decorativo */}
            <div className="absolute -inset-3 border-2 border-azul-cielo/30 rounded-3xl -z-10 transform -rotate-1" />
          </div>
        </div>

        {/* Características */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {caracteristicas.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amarillo-mostaza to-[#F7DC6F] rounded-xl flex items-center justify-center mx-auto mb-3">
                <item.icon className="w-6 h-6 text-marron-terracota" />
              </div>
              <p className="font-medium text-marron-terracota text-sm">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Información de ubicación */}
        <div className="bg-gradient-to-r from-marron-terracota to-[#A0522D] rounded-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-mission text-2xl font-bold text-white mb-2">
                Visítanos en Zona 2
              </h3>
              <p className="text-white/80 mb-4">
                Estamos ubicados en el corazón de la Ciudad de Guatemala, fácilmente accesibles.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-white/90">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amarillo-mostaza" />
                  Código Plus: MF2J+3J
                </span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Casa+Guerreros+de+Cristo+Zona+2+Guatemala"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-marron-terracota rounded-lg font-semibold hover:bg-amarillo-mostaza transition-colors"
              >
                <MapPin className="w-5 h-5" />
                Ver en Google Maps
              </a>
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amarillo-mostaza text-marron-terracota rounded-lg font-semibold hover:bg-white transition-colors"
              >
                Cómo Llegar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Instalaciones;
