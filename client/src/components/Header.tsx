import logoUrl from "@assets/logo_1761680535014.jpg";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  whatsappNumber?: string;
}

export default function Header({ whatsappNumber = "5511973096256" }: HeaderProps) {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}`, "_blank", "noopener,noreferrer");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-4 max-w-5xl">
        <div className="flex items-center gap-4">
          <img
            src={logoUrl}
            alt="Logotipo Acesse Medic"
            className="h-16 md:h-18 w-auto rounded-lg shadow-lg"
            data-testid="img-logo"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight" data-testid="text-brand-name">
              Acesse Medic
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground" data-testid="text-brand-tagline">
              Atendimento acessível · Consultas e Agendamentos
            </p>
          </div>
        </div>
        <nav>
          <Button
            variant="default"
            size="default"
            onClick={handleWhatsApp}
            className="gap-2"
            data-testid="button-whatsapp-header"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
