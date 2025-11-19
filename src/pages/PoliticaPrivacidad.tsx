import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import logo from "@/assets/valaigua-logo.png";

const PoliticaPrivacidad = () => {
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
        <h1 className="text-4xl font-bold text-foreground mb-8">Política de Privacidad</h1>
        
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>
            De conformidad con el Reglamento (UE) 2016/679 (Reglamento General de Protección de Datos - RGPD) 
            y la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales 
            (LOPDGDD), se informa a los usuarios de lo siguiente:
          </p>

          <div className="bg-card p-6 rounded-lg border border-border space-y-4">
            <div>
              <p className="font-semibold text-foreground">Responsable del tratamiento:</p>
              <p>VALAIGUA ESSENCE S.L.</p>
              <p>Datos de contacto: clientes@valaigua.com</p>
            </div>

            <div>
              <p className="font-semibold text-foreground">Finalidad del tratamiento:</p>
              <p>
                Los datos personales que el usuario proporcione a través del formulario de contacto 
                serán utilizados exclusivamente para atender y responder a las solicitudes de información. 
                No se cederán datos a terceros, salvo obligación legal.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">Base jurídica:</p>
              <p>
                La base jurídica para el tratamiento es el consentimiento del interesado al enviar 
                su información de contacto.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">Conservación de datos:</p>
              <p>
                Los datos se conservarán únicamente durante el tiempo necesario para gestionar la 
                comunicación o cumplir las obligaciones legales.
              </p>
            </div>

            <div>
              <p className="font-semibold text-foreground">Derechos del usuario:</p>
              <p>
                Los usuarios pueden ejercer sus derechos de acceso, rectificación, supresión, oposición, 
                limitación y portabilidad mediante solicitud escrita al correo electrónico indicado, 
                adjuntando copia de un documento identificativo.
              </p>
            </div>
          </div>

          <p>
            VALAIGUA ESSENCE S.L. se compromete a garantizar la confidencialidad y seguridad de los 
            datos personales, adoptando las medidas técnicas y organizativas necesarias para evitar 
            su alteración, pérdida, tratamiento o acceso no autorizado.
          </p>
        </div>
      </main>
    </div>
  );
};

export default PoliticaPrivacidad;
