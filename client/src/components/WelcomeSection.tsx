import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface WelcomeSectionProps {
  onStart: () => void;
}

export default function WelcomeSection({ onStart }: WelcomeSectionProps) {
  return (
    <Card className="p-8 md:p-10">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-welcome-title">
            Bem-vindo à Acesse Medic
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed" data-testid="text-welcome-description">
            Plataforma acessível para marcar consultas, conversar com profissionais e visualizar disponibilidade em tempo real.
          </p>
        </div>
        <div>
          <Button
            size="lg"
            onClick={onStart}
            className="w-full sm:w-auto"
            data-testid="button-start-questionnaire"
          >
            Iniciar questionário
          </Button>
        </div>
      </div>
    </Card>
  );
}
