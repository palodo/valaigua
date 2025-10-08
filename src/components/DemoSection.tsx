import { Button } from "./ui/button";
import { Calendar, Phone, Mail } from "lucide-react";

const DemoSection = () => {
  return (
    <section id="demo" className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-glow border border-border p-8 md:p-12 text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-primary">
                <Calendar className="h-8 w-8 text-primary-foreground" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Solicita una Demo Gratuita
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Limpieza ecológica con agua ozonizada con uno de nuestros expertos. 
                Pide más información sin compromiso.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg"
                className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft text-lg px-8"
                onClick={() => window.open('https://wa.me/34684779252?text=Hola,%20me%20gustaría%20solicitar%20una%20demo%20gratuita%20de%20Valaigua', '_blank')}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Reservar Demo
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 text-lg px-8"
                onClick={() => window.location.href = 'tel:+34684779252'}
              >
                <Phone className="mr-2 h-5 w-5" />
                Llamar Ahora
              </Button>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">
                O contáctanos directamente
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a 
                  href="tel:+34684779252" 
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+34 684 779 252</span>
                </a>
                <span className="hidden sm:inline text-muted-foreground">•</span>
                <a 
                  href="mailto:clientes@valaigua.com" 
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>clientes@valaigua.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
