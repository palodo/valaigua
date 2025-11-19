import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import logo from "@/assets/valaigua-logo.png";

const AvisoLegal = () => {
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
        <h1 className="text-4xl font-bold text-foreground mb-8">Aviso Legal</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>
            En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002, 
            de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico 
            (LSSI-CE), se informa de los siguientes datos:
          </p>

          <div className="bg-card p-6 rounded-lg border border-border">
            <p className="font-semibold text-foreground mb-2">Titular del sitio web:</p>
            <p>VALAIGUA ESSENCE S.L.</p>
            <p>CIF: B75694984</p>
            <p>Domicilio: C/ González Martí 3, Valencia</p>
            <p>Correo electrónico: clientes@valaigua.com</p>
            <p className="mt-4">
              Inscrita en el Registro Mercantil de València y su provincia, hoja V-223559, 
              inscripción 1, en virtud de la escritura autorizada el 27 de diciembre de 2024 
              por el notario de Llíria, Ernesto Ríos Segarra.
            </p>
          </div>

          <p>
            La finalidad de este sitio web es ofrecer información sobre los productos y servicios 
            de tratamiento de agua y sistemas de ozono de la empresa, sin que se realicen ventas en línea.
          </p>

          <p>
            El acceso y uso del sitio web atribuye la condición de usuario, aceptando desde dicho 
            acceso las presentes condiciones de uso. El titular no se responsabiliza del uso indebido 
            de la información contenida en la web ni de los daños o pérdidas que puedan derivarse de 
            dicho uso.
          </p>
        </div>
      </main>
    </div>
  );
};

export default AvisoLegal;
