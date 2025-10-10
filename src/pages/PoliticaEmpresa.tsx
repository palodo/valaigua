import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/valaigua-logo.png";

const PoliticaEmpresa = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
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
            <Button 
              variant="outline"
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Política de Empresa
          </h1>

          <div className="prose prose-lg max-w-none space-y-6">
            <section className="bg-card rounded-2xl p-8 border border-border shadow-soft">
              <h2 className="text-2xl font-bold text-card-foreground mb-4">CLÁUSULAS</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">1. Primera. Derecho de desistimiento</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    El comprador comunica su decisión inequívoca de desistir del contrato de compraventa mencionado, 
                    dentro del plazo legal de 14 días naturales desde la recepción de los productos, sin necesidad de 
                    justificar su decisión. El coste de la desinstalación ascenderá a 350€ y los gastos derivados de 
                    la desinstalación ascenderán a 250€.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">2. Segunda. Condición del producto</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    El comprador se compromete a devolver los productos en perfecto estado, sin haber sido manipulados 
                    ni desinstalados por personal no autorizado. Cualquier alteración o intervención no autorizada 
                    sobre el producto anulará el derecho de desistimiento.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">3. Tercera. Embalaje original</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    El comprador deberá conservar y devolver los productos en su embalaje original completo, incluidos 
                    todos sus accesorios, manuales y documentación.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">4. Cuarta. Forma de notificación</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    El desistimiento deberá notificarse por escrito al vendedor, dentro del plazo legal, mediante 
                    cualquiera de los siguientes medios:
                  </p>
                  <ul className="list-disc list-inside mt-2 text-muted-foreground space-y-1">
                    <li>Carta certificada con acuse de recibo</li>
                    <li>Formulario de desistimiento</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">5. Quinta. Efectos del desistimiento</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Una vez recibido el producto por el vendedor y comprobado su estado conforme a lo indicado, 
                    se procederá a la devolución del importe pagado, utilizando el mismo medio de pago empleado por 
                    el comprador, en un plazo máximo de 14 días naturales desde la recepción del desistimiento.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PoliticaEmpresa;
