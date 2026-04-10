import { MapPin, Phone, Clock, AlertTriangle, MessageCircle, Navigation, ExternalLink } from 'lucide-react';

const Contacto = () => {
  const telefonos = [
    { numero: '5729 5689', label: 'Principal', principal: true },
    { numero: '2221 2844', label: 'Adicional', principal: false },
    { numero: '4147 4571', label: 'Adicional', principal: false },
  ];

  return (
    <section id="contacto" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-crema via-white to-marron-terracota/5" />
      
      {/* Patrón decorativo */}
      <div className="absolute top-0 left-0 w-full h-32 pattern-dots text-marron-terracota opacity-[0.04]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-amarillo-mostaza/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-48 h-48 bg-azul-cielo/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rojo-oscuro/10 rounded-full mb-4">
            <Phone className="w-4 h-4 text-rojo-oscuro" />
            <span className="text-sm font-medium text-marron-terracota">Contacto</span>
          </div>
          <h2 className="font-mission text-3xl md:text-4xl lg:text-5xl font-bold text-marron-terracota mb-6">
            Da el Primer Paso hacia tu Victoria
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Estamos aquí para ti las 24 horas del día. No esperes más para comenzar 
            tu camino hacia la libertad.
          </p>
        </div>

        {/* Contenido principal */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Columna izquierda - Información */}
          <div className="space-y-6">
            {/* Tarjeta de dirección */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amarillo-mostaza/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-marron-terracota" />
                </div>
                <div>
                  <h3 className="font-mission text-lg font-bold text-marron-terracota mb-2">
                    Dirección
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    1a. Avenida 1-57, Zona 2<br />
                    Ciudad de Guatemala
                  </p>
                  <p className="text-sm text-azul-cielo mt-2 font-medium">
                    Código Plus: MF2J+3J
                  </p>
                </div>
              </div>
            </div>

            {/* Tarjeta de teléfonos */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-rojo-oscuro/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-rojo-oscuro" />
                </div>
                <div className="flex-1">
                  <h3 className="font-mission text-lg font-bold text-marron-terracota mb-3">
                    Teléfonos
                  </h3>
                  <div className="space-y-3">
                    {telefonos.map((tel, index) => (
                      <a
                        key={index}
                        href={`tel:${tel.numero.replace(/\s/g, '')}`}
                        className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                          tel.principal
                            ? 'bg-rojo-oscuro text-white hover:bg-rojo-oscuro/90'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Phone className={`w-4 h-4 ${tel.principal ? 'text-amarillo-mostaza' : 'text-marron-terracota'}`} />
                          <span className="font-semibold">{tel.numero}</span>
                        </div>
                        <span className={`text-xs ${tel.principal ? 'text-white/80' : 'text-gray-500'}`}>
                          {tel.label}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de horario */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-azul-cielo/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-azul-cielo" />
                </div>
                <div>
                  <h3 className="font-mission text-lg font-bold text-marron-terracota mb-2">
                    Horario de Atención
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="badge-24h text-xs">
                      <Clock className="w-3 h-3" />
                      Abierto 24 Horas
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg mt-3">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <p className="text-sm">
                      <strong>Nota:</strong> El horario puede variar en Viernes Santo.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Botones de acción rápida */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:57295689"
                className="btn-cta justify-center"
              >
                <Phone className="w-5 h-5" />
                Llamar
              </a>
              <a
                href="https://wa.me/50257295689"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Columna derecha - Mapa */}
          <div className="space-y-6">
            {/* Mapa embebido */}
            <div className="bg-white rounded-2xl p-4 shadow-card h-full min-h-[400px]">
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.1234567890123!2d-90.51234567890123!3d14.642345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTrCsDM4JzMyLjQiTiA5MMKwMzAnNDQuNCJX!5e0!3m2!1ses!2sgt!4v1234567890123!5m2!1ses!2sgt"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Casa Guerreros de Cristo"
                  className="rounded-xl"
                />
                
                {/* Overlay con información */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mission font-bold text-marron-terracota">Casa Guerreros de Cristo</p>
                      <p className="text-sm text-gray-600">Centro de Recuperación</p>
                    </div>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Casa+Guerreros+de+Cristo+Zona+2+Guatemala"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-marron-terracota text-white rounded-lg text-sm font-medium hover:bg-marron-terracota/90 transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      Cómo Llegar
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Banner de urgencia */}
        <div className="mt-12 bg-gradient-to-r from-rojo-oscuro to-[#B03A2E] rounded-2xl p-8 text-center">
          <h3 className="font-mission text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Necesitas Ayuda Urgente?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            No esperes más para dar el primer paso. Estamos disponibles las 24 horas 
            para atenderte y guiarte hacia tu recuperación.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:57295689"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-rojo-oscuro rounded-xl font-bold text-lg hover:bg-amarillo-mostaza transition-colors"
            >
              <Phone className="w-5 h-5" />
              Llama al 5729 5689
            </a>
            <a
              href="https://wa.me/50257295689"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amarillo-mostaza text-marron-terracota rounded-xl font-bold text-lg hover:bg-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp 24/7
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
