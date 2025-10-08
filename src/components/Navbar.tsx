import { Droplets } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Droplets className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              VALAIGUA ESSENCE
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#productos" className="text-foreground hover:text-primary transition-colors">
              Productos
            </a>
            <a href="#beneficios" className="text-foreground hover:text-primary transition-colors">
              Beneficios
            </a>
            <a href="#demo" className="text-foreground hover:text-primary transition-colors">
              Demo Gratis
            </a>
          </div>

          <Button className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity">
            Contactar
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
