import { Droplets } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Droplets className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">VALAIGUA</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Soluciones avanzadas para el tratamiento y purificación del agua.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Purificador de Agua</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sistema de Ozono</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Fuentes de Agua</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Acerca de</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contacto</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Empresa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+34 900 000 000</li>
              <li>info@valaigua.com</li>
              <li>Barcelona, España</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 Valaigua Essence. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
