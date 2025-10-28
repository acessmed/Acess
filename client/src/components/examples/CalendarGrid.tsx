import { useState } from "react";
import CalendarGrid from "../CalendarGrid";

export default function CalendarGridExample() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <CalendarGrid
      selectedDate={selectedDate}
      onSelectDate={(date) => {
        setSelectedDate(date);
        console.log("Selected date:", date);
      }}
    />
  );
}
