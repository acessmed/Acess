import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MessageCircle } from "lucide-react";

interface ConfirmationSectionProps {
  message: string;
  whatsappNumber: string;
}

export default function ConfirmationSection({
  message,
  whatsappNumber,
}: ConfirmationSectionProps) {
  return (
    <Card className="p-8 md:p-10">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle2 className="h-16 w-16 text-primary" data-testid="icon-success" />
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-3" data-testid="text-confirmation-title">
            Confirmação
          </h3>
          <p className="text-base text-muted-foreground leading-relaxed" data-testid="text-confirmation-message">
            {message}
          </p>
        </div>
        <div className="pt-2">
          <p className="text-sm text-muted-foreground mb-4">
            <strong>Contato para conversas:</strong>
          </p>
          <Button
            size="lg"
            className="gap-2"
            onClick={() => window.open(`https://wa.me/${whatsappNumber}`, "_blank", "noopener,noreferrer")}
            data-testid="button-whatsapp-confirmation"
          >
            <MessageCircle className="h-5 w-5" />
            Abrir WhatsApp
          </Button>
        </div>
      </div>
    </Card>
  );
}
