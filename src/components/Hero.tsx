import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-water-new.jpg";
import logo from "@/assets/valaigua-logo.png";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" />
      </div>

      {/* Floating Bubbles */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-24 h-24 bg-accent/20 rounded-full blur-xl animate-float" />
        <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-secondary/20 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/90 backdrop-blur-sm rounded-full border border-border shadow-soft">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Tecnología de Purificación Avanzada</span>
          </div>

          <div className="flex justify-center mb-6">
            <img 
              src={logo} 
              alt="Valaigua Essence" 
              className="h-32 md:h-40 w-auto drop-shadow-2xl transition-none"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight font-serif">
            <span className="block text-foreground">VALAIGUA</span>
            <span className="block bg-gradient-primary bg-clip-text text-transparent mt-2">
              ESSENCE
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-serif">
            Limpieza con agua y ozono: sin químicos, sin residuos, 
            <span className="text-primary font-semibold"> solo bienestar</span> para ti y tu hogar
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg"
              className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-glow text-lg px-8"
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar Demo Gratis
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 text-lg px-8 bg-background/50 backdrop-blur-sm"
              onClick={() => document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Productos
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Ecológico</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">0</div>
              <div className="text-sm text-muted-foreground">Químicos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">+5000</div>
              <div className="text-sm text-muted-foreground">Clientes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
