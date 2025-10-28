import ProfessionalsList from "../ProfessionalsList";

export default function ProfessionalsListExample() {
  const mockProfessionals = [
    {
      id: "1",
      name: "Dr. Ana Flávia",
      specialty: "Clínica Geral",
      whatsappNumber: "5511973096256",
    },
    {
      id: "2",
      name: "Dr. Nathállya",
      specialty: "Neurocirurgiã",
      whatsappNumber: "5511973096256",
    },
    {
      id: "3",
      name: "Dr. Yasmin",
      specialty: "Psicóloga Infantil",
      whatsappNumber: "5511973096256",
    },
  ];

  return (
    <ProfessionalsList
      professionals={mockProfessionals}
      onSchedule={(prof) => console.log("Schedule with:", prof.name)}
    />
  );
}
