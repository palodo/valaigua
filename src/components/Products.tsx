import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Droplet, Wind, GlassWater, ArrowRight } from "lucide-react";
import purifierImg from "@/assets/purifier.jpg";
import ozoneImg from "@/assets/ozone-system.jpg";
import fountainImg from "@/assets/fuente.png";
#import fountainImg from "@/assets/water-fountain.jpg";


const products = [
  {
    icon: Droplet,
    title: "Purificador de Agua",
    description: "Convierte el agua de tu grifo en agua pura, segura y deliciosa. Elimina impurezas, cloro, cal y bacterias, protegiendo tu salud y la de tu familia.",
    features: ["Sin botellas", "Sin plásticos", "Agua cristalina"],
    image: purifierImg,
    color: "from-primary to-accent",
  },
  {
    icon: Wind,
    title: "Sistema de Ozono",
    description: "Limpia, desinfecta y desodoriza con solo agua y ozono. Tecnología natural que elimina virus, bacterias y malos olores sin químicos.",
    features: ["Ecológico", "Seguro", "Eficaz"],
    image: ozoneImg,
    color: "from-secondary to-accent",
  },
  {
    icon: GlassWater,
    title: "Fuentes de Agua",
    description: "Hidrátate con comodidad y estilo. Agua fría, caliente o a temperatura ambiente al instante, con purificación integrada de calidad óptima.",
    features: ["Práctico", "Elegante", "Sostenible"],
    image: fountainImg,
    color: "from-accent to-primary",
  },
];

const Products = () => {
  return (
    <section id="productos" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Productos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Una inversión en bienestar, ahorro y sostenibilidad
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={product.title}
                className="group hover:shadow-glow transition-all duration-500 border-border overflow-hidden bg-gradient-card animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                </div>
                
                <CardContent className="p-6 space-y-4">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${product.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-card-foreground">
                    {product.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature) => (
                      <span 
                        key={feature}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Button 
                    className="w-full group/btn bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
                    onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Más Información
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
