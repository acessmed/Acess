import { Button } from "@/components/ui/button";

const TIME_SLOTS = ["08:00", "09:30", "11:00", "14:00", "15:30", "17:00"];

interface TimeSlotsProps {
  selectedDate: Date;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export default function TimeSlots({
  selectedDate,
  selectedTime,
  onSelectTime,
}: TimeSlotsProps) {
  const isBooked = (time: string) => {
    return (selectedDate.getDate() + time.length) % 3 === 0;
  };

  return (
    <div className="mt-6">
      <h4 className="text-sm font-medium text-muted-foreground mb-3" data-testid="text-timeslots-title">
        Horários disponíveis
      </h4>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        {TIME_SLOTS.map((time) => {
          const booked = isBooked(time);
          const isSelected = selectedTime === time;

          return (
            <Button
              key={time}
              variant={isSelected ? "default" : "secondary"}
              disabled={booked}
              onClick={() => !booked && onSelectTime(time)}
              className="h-12"
              data-testid={`button-timeslot-${time.replace(":", "")}`}
            >
              {time}
              {booked && <span className="ml-1 text-xs opacity-70">— Ocupado</span>}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
