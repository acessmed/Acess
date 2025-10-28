import { useState } from "react";
import TimeSlots from "../TimeSlots";

export default function TimeSlotsExample() {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const mockDate = new Date();

  return (
    <TimeSlots
      selectedDate={mockDate}
      selectedTime={selectedTime}
      onSelectTime={(time) => {
        setSelectedTime(time);
        console.log("Selected time:", time);
      }}
    />
  );
}
