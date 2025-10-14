import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";
import logo from "@/assets/valaigua-logo.png";
import { useState } from "react";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const Navbar = () => {
  const [open, setOpen] = useState(false);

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

          <div className="flex items-center gap-4">
            <Button 
              className="hidden md:block bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft"
              onClick={() => scrollToSection('demo')}
            >
              Contactar
            </Button>

            {/* Mobile Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-background">
                <div className="flex flex-col gap-6 mt-8">
                  <button 
                    onClick={() => {
                      scrollToSection('productos');
                      setOpen(false);
                    }} 
                    className="text-foreground hover:text-primary transition-colors font-medium text-left"
                  >
                    Productos
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('acerca');
                      setOpen(false);
                    }} 
                    className="text-foreground hover:text-primary transition-colors font-medium text-left"
                  >
                    Acerca de Valaigua
                  </button>
                  <button 
                    onClick={() => {
                      scrollToSection('demo');
                      setOpen(false);
                    }} 
                    className="text-foreground hover:text-primary transition-colors font-medium text-left"
                  >
                    Demo Gratis
                  </button>
                  <Link 
                    to="/politica-de-empresa" 
                    className="text-foreground hover:text-primary transition-colors font-medium text-left"
                    onClick={() => setOpen(false)}
                  >
                    Política de Empresa
                  </Link>
                  <Button 
                    className="bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft mt-4"
                    onClick={() => {
                      scrollToSection('demo');
                      setOpen(false);
                    }}
                  >
                    Contactar
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
