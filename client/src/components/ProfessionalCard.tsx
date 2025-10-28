import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Calendar } from "lucide-react";
import type { Professional } from "@shared/schema";

interface ProfessionalCardProps {
  professional: Professional;
  onSchedule: (professional: Professional) => void;
  onWhatsApp: (professional: Professional) => void;
}

export default function ProfessionalCard({
  professional,
  onSchedule,
  onWhatsApp,
}: ProfessionalCardProps) {
  return (
    <Card className="p-5 hover-elevate active-elevate-2">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-foreground" data-testid={`text-professional-name-${professional.id}`}>
            {professional.name}
          </h4>
          <p className="text-sm text-muted-foreground mt-1" data-testid={`text-professional-specialty-${professional.id}`}>
            {professional.specialty}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="default"
            onClick={() => onWhatsApp(professional)}
            className="gap-2"
            data-testid={`button-whatsapp-${professional.id}`}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </Button>
          <Button
            onClick={() => onSchedule(professional)}
            className="gap-2"
            data-testid={`button-schedule-${professional.id}`}
          >
            <Calendar className="h-4 w-4" />
            Agendar
          </Button>
        </div>
      </div>
    </Card>
  );
}
