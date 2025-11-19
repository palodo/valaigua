import logo from "@/assets/valaigua-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img 
                src={logo} 
                alt="Valaigua Essence" 
                className="h-10 w-auto drop-shadow-md"
              />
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
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#acerca" className="hover:text-primary transition-colors">Acerca de Valaigua</a></li>
              <li><a href="#demo" className="hover:text-primary transition-colors">Contacto</a></li>
              <li><a href="/politica-de-empresa" className="hover:text-primary transition-colors">Política de Empresa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/aviso-legal" className="hover:text-primary transition-colors">Aviso Legal</a></li>
              <li><a href="/politica-de-privacidad" className="hover:text-primary transition-colors">Política de Privacidad</a></li>
              <li><a href="/politica-de-cookies" className="hover:text-primary transition-colors">Política de Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>+34 684 779 252</li>
              <li>clientes@valaigua.com</li>
              <li>AV. Pío XII, nº1, 46009 Valencia</li>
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
