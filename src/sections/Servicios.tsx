import { Wine, Pill, BookOpen, Cross, Heart, Users, Sparkles, HandHeart } from 'lucide-react';

const Servicios = () => {
  const servicios = [
    {
      icon: Wine,
      title: 'Tratamiento de Alcoholismo',
      description: 'Rompe las cadenas del alcohol con nuestro programa especializado. Desintoxicación segura acompañada de apoyo espiritual constante.',
      features: ['Desintoxicación médica', 'Terapia grupal', 'Acompañamiento espiritual', 'Seguimiento continuo'],
      color: 'from-azul-cielo to-[#85C1E9]',
      bgIcon: 'bg-azul-cielo/10',
    },
    {
      icon: Pill,
      title: 'Tratamiento de Drogadicción',
      description: 'Recuperación física y espiritual para dejar atrás las drogas. Un camino hacia la libertad con la ayuda de Dios.',
      features: ['Desintoxicación integral', 'Rehabilitación física', 'Consejería pastoral', 'Reintegración familiar'],
      color: 'from-rojo-oscuro to-[#B03A2E]',
      bgIcon: 'bg-rojo-oscuro/10',
    },
    {
      icon: BookOpen,
      title: 'Consejería Espiritual',
      description: 'Acompañamiento pastoral y oración para sanar el alma. La fe como pilar fundamental de tu recuperación total.',
      features: ['Estudio bíblico', 'Oración diaria', 'Mentoría espiritual', 'Retiros espirituales'],
      color: 'from-amarillo-mostaza to-[#F7DC6F]',
      bgIcon: 'bg-amarillo-mostaza/20',
    },
  ];

  const beneficios = [
    { icon: Heart, text: 'Atención personalizada 24/7' },
    { icon: Users, text: 'Comunidad de apoyo' },
    { icon: Sparkles, text: 'Ambiente familiar y seguro' },
    { icon: HandHeart, text: 'Acompañamiento continuo' },
  ];

  return (
    <section id="servicios" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FFF8E1] to-white" />
      
      {/* Patrones decorativos */}
      <div className="absolute top-0 left-0 w-full h-32 pattern-dots text-marron-terracota opacity-[0.04]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-40 left-0 w-24 h-24 bg-amarillo-mostaza/10 rounded-full blur-2xl" />
      <div className="absolute bottom-40 right-0 w-32 h-32 bg-azul-cielo/10 rounded-full blur-2xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amarillo-mostaza/20 rounded-full mb-4">
            <Cross className="w-4 h-4 text-marron-terracota" />
            <span className="text-sm font-medium text-marron-terracota">Nuestros Servicios</span>
          </div>
          <h2 className="font-mission text-3xl md:text-4xl lg:text-5xl font-bold text-marron-terracota mb-6">
            Recuperación Integral
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Ofrecemos un programa completo de rehabilitación que aborda todos los aspectos 
            de la adicción: físico, emocional y espiritual.
          </p>
        </div>

        {/* Cards de servicios */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {servicios.map((servicio, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
            >
              {/* Header con gradiente */}
              <div className={`h-2 bg-gradient-to-r ${servicio.color}`} />
              
              <div className="p-8">
                {/* Icono */}
                <div className={`w-16 h-16 ${servicio.bgIcon} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <servicio.icon className="w-8 h-8 text-marron-terracota" />
                </div>

                {/* Título */}
                <h3 className="font-mission text-xl font-bold text-marron-terracota mb-4">
                  {servicio.title}
                </h3>

                {/* Descripción */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {servicio.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {servicio.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${servicio.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${servicio.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            </div>
          ))}
        </div>

        {/* Banner de beneficios */}
        <div className="bg-white rounded-2xl shadow-card p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-mission text-2xl font-bold text-marron-terracota mb-4">
                ¿Por qué elegirnos?
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                En Casa Guerreros de Cristo entendemos que la recuperación es una batalla 
                que no debes pelear solo. Nuestro enfoque integral combina el cuidado médico 
                profesional con el poder transformador de la fe.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-amarillo-mostaza/20 text-marron-terracota rounded-full text-sm font-medium">
                  24 Horas
                </span>
                <span className="px-4 py-2 bg-azul-cielo/20 text-marron-terracota rounded-full text-sm font-medium">
                  Atención Personalizada
                </span>
                <span className="px-4 py-2 bg-rojo-oscuro/10 text-marron-terracota rounded-full text-sm font-medium">
                  Base Cristiana
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {beneficios.map((beneficio, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-crema rounded-xl hover:bg-amarillo-mostaza/10 transition-colors"
                >
                  <div className="w-10 h-10 bg-marron-terracota rounded-lg flex items-center justify-center flex-shrink-0">
                    <beneficio.icon className="w-5 h-5 text-amarillo-mostaza" />
                  </div>
                  <span className="text-sm font-medium text-marron-terracota">{beneficio.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            ¿Tienes preguntas sobre nuestros servicios?
          </p>
          <a
            href="tel:57295689"
            className="btn-cta inline-flex"
          >
            Llámanos ahora
          </a>
        </div>
      </div>
    </section>
  );
};

export default Servicios;
