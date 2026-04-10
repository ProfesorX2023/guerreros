import { Phone, MessageCircle, ChevronDown, Shield, Cross, Heart } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-crema via-[#FFF8E1] to-[#FEF9E7]" />
      
      {/* Patrón de puntos decorativo */}
      <div className="absolute inset-0 pattern-dots text-marron-terracota opacity-[0.03]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-20 left-10 w-32 h-32 border-2 border-amarillo-mostaza/20 rounded-full animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-40 right-20 w-24 h-24 border-2 border-azul-cielo/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-marron-terracota/10 rounded-full animate-float" style={{ animationDelay: '2s' }} />

      {/* Líneas decorativas */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-marron-terracota via-amarillo-mostaza to-azul-cielo" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Columna izquierda - Imagen religiosa */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Marco decorativo */}
              <div className="absolute -inset-4 border-2 border-amarillo-mostaza/30 rounded-2xl transform rotate-2" />
              <div className="absolute -inset-4 border-2 border-marron-terracota/20 rounded-2xl transform -rotate-1" />
              
              {/* Imagen principal */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl divine-glow">
                <img
                  src="/jesus-rescate.jpg"
                  alt="Jesús cargando a una persona - Símbolo de rescate divino"
                  className="w-full h-auto object-cover"
                />
                {/* Overlay sutil */}
                <div className="absolute inset-0 bg-gradient-to-t from-marron-terracota/20 via-transparent to-transparent" />
              </div>

              {/* Badge flotante */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl p-4 border-2 border-amarillo-mostaza/30">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amarillo-mostaza rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-marron-terracota" />
                  </div>
                  <div>
                    <p className="font-mission font-bold text-marron-terracota text-sm">5.0 Estrellas</p>
                    <p className="text-xs text-gray-500">En Google Maps</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Contenido */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            {/* Badge superior */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amarillo-mostaza/20 rounded-full mb-6">
              <Cross className="w-4 h-4 text-marron-terracota" />
              <span className="text-sm font-medium text-marron-terracota">Centro de Recuperación y Desintoxicación</span>
            </div>

            {/* Título principal */}
            <h1 className="font-mission text-4xl md:text-5xl lg:text-6xl font-bold text-marron-terracota leading-tight mb-4">
              ¿Cansado de{' '}
              <span className="relative inline-block">
                Pelear Solo?
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C50 2 150 2 198 8" stroke="#F4D03F" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <h2 className="font-mission text-2xl md:text-3xl lg:text-4xl font-semibold text-azul-cielo mb-6">
              Sí Hay una Solución.
            </h2>

            {/* Subtítulo */}
            <p className="text-lg md:text-xl text-gray-700 mb-4 leading-relaxed">
              <strong className="text-marron-terracota">Casa Guerreros de Cristo:</strong> Recuperación y Desintoxicación Integral.
            </p>
            <p className="text-base text-gray-600 mb-8 leading-relaxed">
              Alcanza la victoria contra el alcoholismo y las drogas con la ayuda de Dios. 
              No pelees solo, deja que <span className="text-azul-cielo font-semibold">Cristo sea tu Guerrero</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="tel:57295689"
                className="btn-cta text-lg py-4 px-8"
              >
                <Phone className="w-5 h-5" />
                Llama al 5729 5689
              </a>
              <a
                href="https://wa.me/50257295689"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-lg py-4 px-8"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp 24/7
              </a>
            </div>

            {/* Características */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Heart className="w-4 h-4 text-rojo-oscuro" />
                <span>Atención con amor</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-azul-cielo" />
                <span>Proceso seguro</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Cross className="w-4 h-4 text-amarillo-mostaza" />
                <span>Base espiritual</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block">
          <button
            onClick={() => scrollToSection('#nosotros')}
            className="flex flex-col items-center gap-2 text-marron-terracota/60 hover:text-marron-terracota transition-colors"
          >
            <span className="text-xs font-medium">Conoce más</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
