import { Card } from "@/components/ui/card";
import ProfessionalCard from "./ProfessionalCard";
import type { Professional } from "@shared/schema";

interface ProfessionalsListProps {
  professionals: Professional[];
  onSchedule: (professional: Professional) => void;
}

export default function ProfessionalsList({
  professionals,
  onSchedule,
}: ProfessionalsListProps) {
  const handleWhatsApp = (professional: Professional) => {
    const message = encodeURIComponent(
      `Olá, gostaria de informações. Profissional: ${professional.name} - ${professional.specialty}`
    );
    window.open(
      `https://wa.me/${professional.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <Card className="p-6 md:p-8">
      <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-professionals-title">
        Profissionais Disponíveis
      </h3>
      <div className="space-y-3">
        {professionals.map((professional) => (
          <ProfessionalCard
            key={professional.id}
            professional={professional}
            onSchedule={onSchedule}
            onWhatsApp={handleWhatsApp}
          />
        ))}
      </div>
    </Card>
  );
}
