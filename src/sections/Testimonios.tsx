import { Quote, Star, Heart, Cross, Sparkles } from 'lucide-react';

const Testimonios = () => {
  const testimonios = [
    {
      texto: "Yo creí que no tenía salida, pero en Guerreros de Cristo encontré la fuerza para seguir. Dios me rescató cuando ya no podía más.",
      autor: "Un Guerrero Restaurado",
      tipo: "Alcoholismo",
    },
    {
      texto: "Pensé que mi familia me había abandonado, pero aquí descubrí que Dios nunca me dejó solo. Hoy soy libre.",
      autor: "Un Hijo Redimido",
      tipo: "Drogadicción",
    },
    {
      texto: "La oración y el apoyo de esta comunidad me devolvieron la esperanza. Cristo cargó conmigo cuando no podía caminar.",
      autor: "Un Testigo de Fe",
      tipo: "Recuperación Total",
    },
  ];

  const frasesEsperanza = [
    "Sí hay solución",
    "Cristo carga contigo",
    "Gana la batalla",
    "Recuperación total",
    "Ponte la armadura de Dios",
    "No estás solo",
  ];

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FFF8E1] to-crema" />
      
      {/* Patrón de puntos */}
      <div className="absolute inset-0 pattern-dots text-marron-terracota opacity-[0.03]" />
      
      {/* Elementos decorativos */}
      <div className="absolute top-10 left-10 w-32 h-32 border border-amarillo-mostaza/20 rounded-full" />
      <div className="absolute bottom-10 right-10 w-40 h-40 border border-azul-cielo/20 rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-amarillo-mostaza/5 rounded-full blur-2xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Encabezado */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rojo-oscuro/10 rounded-full mb-4">
            <Heart className="w-4 h-4 text-rojo-oscuro" />
            <span className="text-sm font-medium text-marron-terracota">Historias de Victoria</span>
          </div>
          <h2 className="font-mission text-3xl md:text-4xl lg:text-5xl font-bold text-marron-terracota mb-6">
            Testimonios de Esperanza
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Cada historia de recuperación es una victoria de Dios. Estas palabras 
            reflejan el poder transformador de la fe y el amor.
          </p>
        </div>

        {/* Testimonios */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonios.map((testimonio, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
            >
              {/* Icono de comilla */}
              <div className="absolute -top-4 left-6 w-10 h-10 bg-gradient-to-br from-amarillo-mostaza to-[#F7DC6F] rounded-full flex items-center justify-center shadow-lg">
                <Quote className="w-5 h-5 text-marron-terracota" />
              </div>

              {/* Badge de tipo */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-azul-cielo/10 text-azul-cielo rounded-full text-xs font-medium">
                  {testimonio.tipo}
                </span>
              </div>

              {/* Contenido */}
              <div className="pt-4">
                <p className="text-gray-700 leading-relaxed italic mb-6 text-lg">
                  "{testimonio.texto}"
                </p>
                
                {/* Autor */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 bg-gradient-to-br from-marron-terracota to-[#A0522D] rounded-full flex items-center justify-center">
                    <Cross className="w-5 h-5 text-amarillo-mostaza" />
                  </div>
                  <div>
                    <p className="font-semibold text-marron-terracota">{testimonio.autor}</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-amarillo-mostaza fill-amarillo-mostaza" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Decoración */}
              <div className="absolute bottom-4 right-4 opacity-10">
                <Sparkles className="w-12 h-12 text-amarillo-mostaza" />
              </div>
            </div>
          ))}
        </div>

        {/* Nube de palabras de esperanza */}
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-card">
          <h3 className="font-mission text-xl font-bold text-marron-terracota text-center mb-8">
            Palabras que Transforman
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {frasesEsperanza.map((frase, index) => (
              <span
                key={index}
                className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 hover:scale-105 ${
                  index % 3 === 0
                    ? 'bg-amarillo-mostaza/20 text-marron-terracota'
                    : index % 3 === 1
                    ? 'bg-azul-cielo/20 text-marron-terracota'
                    : 'bg-rojo-oscuro/10 text-marron-terracota'
                }`}
              >
                {frase}
              </span>
            ))}
          </div>
        </div>

        {/* Cita bíblica */}
        <div className="mt-16 text-center">
          <div className="inline-block relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-amarillo-mostaza/20 via-azul-cielo/20 to-rojo-oscuro/10 rounded-2xl blur-xl" />
            <blockquote className="relative bg-white/80 backdrop-blur-sm rounded-xl p-8 max-w-2xl">
              <Quote className="w-8 h-8 text-amarillo-mostaza mx-auto mb-4" />
              <p className="font-mission text-xl md:text-2xl text-marron-terracota italic leading-relaxed">
                Todo lo puedo en Cristo que me fortalece.
              </p>
              <p className="mt-4 text-azul-cielo font-semibold">Filipenses 4:13</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonios;
