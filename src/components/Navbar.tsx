import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/valaigua-logo.png";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Navbar = () => {
  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-soft transition-none">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 transition-none">
            <img 
              src={logo} 
              alt="Valaigua Essence Logo" 
              className="h-12 w-auto drop-shadow-md transition-none"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              HOME
            </button>
            <button 
              onClick={() => scrollToSection('productos')} 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Productos
            </button>
            <button 
              onClick={() => scrollToSection('acerca')} 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Acerca de Valaigua
            </button>
            <button 
              onClick={() => scrollToSection('demo')} 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Demo Gratis
            </button>
            <Link 
              to="/politica-de-empresa" 
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Política de Empresa
            </Link>
          </div>

          <Button 
            className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft"
            onClick={() => scrollToSection('demo')}
          >
            Contactar
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
