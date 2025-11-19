import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import logo from "@/assets/valaigua-logo.png";

const PoliticaCookies = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <img src={logo} alt="Valaigua Essence" className="h-10 w-auto" />
          <Button variant="ghost" onClick={() => navigate(-1)}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-24 pb-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Política de Cookies</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>
            El sitio web https://valaigua.com/ utiliza únicamente cookies técnicas necesarias para 
            el correcto funcionamiento y navegación del sitio. No se utilizan cookies analíticas, 
            publicitarias ni de terceros que requieran consentimiento del usuario.
          </p>

          <div className="bg-card p-6 rounded-lg border border-border space-y-4">
            <div>
              <p className="font-semibold text-foreground mb-2">¿Qué son las cookies?</p>
              <p>
                Las cookies son pequeños archivos de texto que se almacenan en el dispositivo del 
                usuario y que permiten el funcionamiento básico de la web.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground mb-2">Tipo de cookies utilizadas:</p>
              <p>
                Este sitio web utiliza únicamente cookies técnicas imprescindibles para su funcionamiento. 
                Estas cookies son necesarias para que la web funcione correctamente y no requieren 
                consentimiento del usuario.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground mb-2">Gestión de cookies:</p>
              <p>
                En cualquier momento el usuario puede configurar su navegador para bloquear o eliminar 
                dichas cookies, sin que ello afecte al acceso o uso de los contenidos del sitio.
              </p>
            </div>
          </div>

          <p>
            Al navegar por este sitio web, el usuario acepta el uso de cookies técnicas imprescindibles 
            para su funcionamiento.
          </p>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm">
              <strong>VALAIGUA ESSENCE S.L.</strong><br />
              CIF: B75694984<br />
              C/ González Martí 3, Valencia<br />
              Email: clientes@valaigua.com<br />
              Sitio web: https://valaigua.com/
            </p>
            <p className="text-sm mt-4">Documento actualizado a fecha de noviembre de 2025.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PoliticaCookies;
