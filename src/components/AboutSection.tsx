import { Card } from "./ui/card";
import { Shield, Award, Users, Leaf } from "lucide-react";
import { Button } from "./ui/button";

const features = [
  {
    icon: Shield,
    title: "Tecnología Avanzada",
    description: "Soluciones de última generación para el tratamiento del agua"
  },
  {
    icon: Award,
    title: "Máxima Calidad",
    description: "Productos desarrollados con los más altos estándares"
  },
  {
    icon: Users,
    title: "Equipo Experto",
    description: "Profesionales dedicados a tu bienestar"
  },
  {
    icon: Leaf,
    title: "Compromiso Ecológico",
    description: "Sostenibilidad y respeto por el medio ambiente"
  }
];

const AboutSection = () => {
  return (
    <section id="acerca" className="py-24 bg-gradient-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Más sobre nuestra marca
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Somos una empresa valenciana especializada en el tratamiento y la purificación del agua, 
            comprometida con ofrecer soluciones innovadoras y sostenibles adaptadas a las necesidades 
            de cada cliente.
            En Valaigua unimos la tecnología más avanzada con la experiencia de 
            nuestro equipo para garantizar agua de la máxima calidad, segura y saludable para el 
            consumo diario.
            Nuestra labor nace en Valencia, tierra de tradición y progreso, desde 
            donde trabajamos con pasión por mejorar la calidad del agua en hogares, negocios e 
            industrias de toda la comunidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={feature.title}
                className="p-6 bg-card/50 backdrop-blur-sm border-border hover:shadow-glow transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 rounded-2xl bg-gradient-primary">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 text-lg px-8 bg-background/50 backdrop-blur-sm"
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Más Información
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
