import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { format, addDays, isWeekend } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Volume2 } from "lucide-react";

interface CalendarGridProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

export default function CalendarGrid({ selectedDate, onSelectDate }: CalendarGridProps) {
  const today = new Date();
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, i));

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSpeakCalendar = () => {
    const availableDays = days
      .filter((d) => !isWeekend(d))
      .slice(0, 5)
      .map((d) => format(d, "EEE dd/MM", { locale: ptBR }))
      .join(", ");
    speak(`Próximos dias disponíveis: ${availableDays}. Use o teclado ou toque para selecionar um dia.`);
  };

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold text-foreground" data-testid="text-calendar-title">
          Agenda (selecione dia e horário)
        </h3>
        <Button
          variant="secondary"
          size="sm"
          onClick={handleSpeakCalendar}
          className="gap-2"
          data-testid="button-speak-calendar"
        >
          <Volume2 className="h-4 w-4" />
          <span className="hidden sm:inline">Ouvir calendário</span>
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const isAvailable = !isWeekend(day);
          const isSelected =
            selectedDate &&
            format(day, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");

          return (
            <Button
              key={index}
              variant={isSelected ? "default" : "secondary"}
              className={`h-16 flex flex-col items-center justify-center p-2 ${
                !isAvailable ? "opacity-40 cursor-not-allowed" : ""
              }`}
              disabled={!isAvailable}
              onClick={() => isAvailable && onSelectDate(day)}
              data-testid={`button-day-${index}`}
            >
              <span className="text-xs font-medium">
                {format(day, "EEE", { locale: ptBR })}
              </span>
              <span className="text-sm font-bold">
                {format(day, "dd/MM")}
              </span>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
