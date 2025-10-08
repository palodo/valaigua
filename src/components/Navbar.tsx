import { Button } from "./ui/button";
import logo from "@/assets/valaigua-logo.png";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img 
              src={logo} 
              alt="Valaigua Essence Logo" 
              className="h-12 w-auto drop-shadow-md"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium">
              HOME
            </a>
            <a href="#productos" className="text-foreground hover:text-primary transition-colors font-medium">
              Productos
            </a>
            <a href="#acerca" className="text-foreground hover:text-primary transition-colors font-medium">
              Acerca de Valaigua
            </a>
            <a href="#demo" className="text-foreground hover:text-primary transition-colors font-medium">
              Demo Gratis
            </a>
          </div>

          <Button 
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft"
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contactar
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
