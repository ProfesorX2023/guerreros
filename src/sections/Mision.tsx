import { Shield, Heart, Users, Cross, BookOpen, HandHeart } from 'lucide-react';

const Mision = () => {
  const pilares = [
    {
      icon: Shield,
      title: 'Fortaleza Espiritual',
      description: 'Fe inquebrantable en Dios como fundamento de toda recuperación. Ponemos la armadura de Dios para resistir toda adversidad.',
      color: 'bg-azul-cielo',
    },
    {
      icon: Heart,
      title: 'Desintoxicación Segura',
      description: 'Cuidado médico y humano durante todo el proceso de recuperación física. Un ambiente seguro para tu sanación.',
      color: 'bg-rojo-oscuro',
    },
    {
      icon: Users,
      title: 'Comunidad de Fe',
      description: 'No estás solo en esta batalla. Una familia que te acompaña, ora y camina contigo hacia la victoria.',
      color: 'bg-amarillo-mostaza',
    },
  ];

  const valores = [
    { icon: Cross, label: 'Fe' },
    { icon: BookOpen, label: 'Esperanza' },
    { icon: HandHeart, label: 'Amor' },
    { icon: Shield, label: 'Fortaleza' },
  ];

  return (
    <section id="nosotros" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-crema via-white to-crema" />
      
      {/* Patrón decorativo */}
      <div className="absolute top-0 left-0 w-full h-24 pattern-dots text-marron-terracota opacity-[0.05]" />
      <div className="absolute bottom-0 left-0 w-full h-24 pattern-dots text-marron-terracota opacity-[0.05]" />

      {/* Elementos decorativos */}
      <div className="absolute top-20 right-10 w-40 h-40 border border-amarillo-mostaza/20 rounded-full" />
      <div className="absolute bottom-20 left-10 w-32 h-32 border border-azul-cielo/20 rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado de sección */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-marron-terracota/10 rounded-full mb-4">
            <Cross className="w-4 h-4 text-marron-terracota" />
            <span className="text-sm font-medium text-marron-terracota">Nuestra Misión</span>
          </div>
          <h2 className="font-mission text-3xl md:text-4xl lg:text-5xl font-bold text-marron-terracota mb-6">
            Guerreros en la Batalla contra la Adicción
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Somos un centro de recuperación y desintoxicación dedicado a rescatar vidas. 
            No solo tratamos el cuerpo, <strong className="text-marron-terracota">restauramos el espíritu</strong>. 
            Como guerreros de Cristo, luchamos contigo para que recuperes tu libertad.
          </p>
        </div>

        {/* Pilares */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pilares.map((pilar, index) => (
            <div
              key={index}
              className="service-card group"
            >
              <div className={`w-16 h-16 ${pilar.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                <pilar.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-mission text-xl font-bold text-marron-terracota mb-3">
                {pilar.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {pilar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Sección de valores */}
        <div className="bg-gradient-to-r from-marron-terracota to-[#A0522D] rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Decoración */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="font-mission text-2xl md:text-3xl font-bold text-white mb-2">
                Nuestros Valores
              </h3>
              <p className="text-white/80">
                Principios que guían cada paso de tu recuperación
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {valores.map((valor, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm hover:bg-white/30 transition-colors">
                    <valor.icon className="w-7 h-7 text-amarillo-mostaza" />
                  </div>
                  <span className="text-white text-sm font-medium">{valor.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cita bíblica */}
        <div className="mt-16 text-center">
          <blockquote className="relative inline-block">
            <span className="absolute -top-8 -left-8 text-8xl text-amarillo-mostaza/30 font-serif">"</span>
            <p className="font-mission text-xl md:text-2xl text-marron-terracota italic max-w-2xl mx-auto px-8">
              Poned toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo.
            </p>
            <span className="absolute -bottom-12 -right-4 text-8xl text-amarillo-mostaza/30 font-serif">"</span>
          </blockquote>
          <p className="mt-6 text-azul-cielo font-semibold">Efesios 6:11</p>
        </div>
      </div>
    </section>
  );
};

export default Mision;
