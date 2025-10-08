import { Shield, Leaf, Heart, Zap } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Seguridad Total",
    description: "Elimina el 99.9% de bacterias, virus y contaminantes sin usar químicos agresivos.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Reduce tu huella de carbono eliminando el uso de plásticos y productos químicos.",
  },
  {
    icon: Heart,
    title: "Salud y Bienestar",
    description: "Agua pura y segura para toda tu familia, protegiendo su salud día a día.",
  },
  {
    icon: Zap,
    title: "Tecnología Avanzada",
    description: "Sistema de ozono de última generación que garantiza los mejores resultados.",
  },
];

const Benefits = () => {
  return (
    <section id="beneficios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            ¿Por Qué Elegir Valaigua?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            La solución perfecta para un hogar más saludable y sostenible
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={benefit.title}
                className="text-center space-y-4 p-6 rounded-2xl hover:bg-card transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-4 rounded-2xl bg-gradient-primary">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground">
                  {benefit.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
