import ProfessionalCard from "../ProfessionalCard";

export default function ProfessionalCardExample() {
  const mockProfessional = {
    id: "1",
    name: "Dr. Ana Flávia",
    specialty: "Clínica Geral",
    whatsappNumber: "5511973096256",
  };

  return (
    <ProfessionalCard
      professional={mockProfessional}
      onSchedule={(prof) => console.log("Schedule with:", prof.name)}
      onWhatsApp={(prof) => console.log("WhatsApp:", prof.name)}
    />
  );
}
