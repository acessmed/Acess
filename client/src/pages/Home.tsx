import { useState } from "react";
import { format } from "date-fns";
import Header from "@/components/Header";
import WelcomeSection from "@/components/WelcomeSection";
import QuestionnaireForm from "@/components/QuestionnaireForm";
import ProfessionalsList from "@/components/ProfessionalsList";
import CalendarGrid from "@/components/CalendarGrid";
import TimeSlots from "@/components/TimeSlots";
import ConfirmationSection from "@/components/ConfirmationSection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import type { Professional } from "@shared/schema";

const WHATSAPP_NUMBER = "5511973096256";

const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: "1",
    name: "Dr. Ana Flávia",
    specialty: "Clínica Geral",
    whatsappNumber: WHATSAPP_NUMBER,
  },
  {
    id: "2",
    name: "Dr. Nathállya",
    specialty: "Neurocirurgiã",
    whatsappNumber: WHATSAPP_NUMBER,
  },
  {
    id: "3",
    name: "Dr. Yasmin",
    specialty: "Psicóloga Infantil",
    whatsappNumber: WHATSAPP_NUMBER,
  },
  {
    id: "4",
    name: "Dr. Maria Eduarda",
    specialty: "Fisioterapeuta",
    whatsappNumber: WHATSAPP_NUMBER,
  },
  {
    id: "5",
    name: "Dr. Maria Eduarda",
    specialty: "Pediatra",
    whatsappNumber: WHATSAPP_NUMBER,
  },
  {
    id: "6",
    name: "Dr. Heloísa",
    specialty: "Dentista",
    whatsappNumber: WHATSAPP_NUMBER,
  },
];

interface QuestionnaireData {
  name: string;
  age: string;
  specialty: string;
  symptoms: string;
}

export default function Home() {
  const [step, setStep] = useState<"welcome" | "questionnaire" | "professionals" | "calendar" | "confirmation">("welcome");
  const [questionnaireData, setQuestionnaireData] = useState<QuestionnaireData | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartQuestionnaire = () => {
    setStep("questionnaire");
    speak("Iniciando o questionário. Por favor, informe seu nome, idade e especialidade desejada.");
  };

  const handleQuestionnaireSubmit = (data: QuestionnaireData) => {
    setQuestionnaireData(data);
    setStep("professionals");
    const count = MOCK_PROFESSIONALS.length;
    speak(`Foram encontrados ${count} profissionais. Escolha um para ver agenda.`);
  };

  const handleScheduleProfessional = (professional: Professional) => {
    setSelectedProfessional(professional);
    setStep("calendar");
    speak(`Você selecionou ${professional.name}, ${professional.specialty}. Agora escolha um dia disponível no calendário.`);
  };

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    speak(`Disponibilidade para ${format(date, "dd/MM/yyyy")}. Selecione um horário.`);
  };

  const handleSelectTime = (time: string) => {
    setSelectedTime(time);
    speak(`Horário ${time} selecionado. Clique em Confirmar Agendamento para finalizar.`);
  };

  const handleConfirmAppointment = () => {
    if (!selectedProfessional || !selectedDate || !selectedTime || !questionnaireData) {
      speak("Selecione profissional, dia e horário.");
      return;
    }

    const dateStr = format(selectedDate, "dd/MM/yyyy");
    const message = `Olá, eu sou ${questionnaireData.name} e gostaria de agendar com ${selectedProfessional.name} (${selectedProfessional.specialty}) em ${dateStr} às ${selectedTime}.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setStep("confirmation");
    speak("Agendamento preparado. Você será redirecionado ao WhatsApp para confirmar com o profissional.");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const confirmationMessage =
    selectedProfessional && selectedDate && selectedTime && questionnaireData
      ? `Olá, eu sou ${questionnaireData.name} e gostaria de agendar com ${selectedProfessional.name} (${selectedProfessional.specialty}) em ${format(selectedDate, "dd/MM/yyyy")} às ${selectedTime}.`
      : "";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header whatsappNumber={WHATSAPP_NUMBER} />

      <main className="flex-1 container mx-auto px-6 py-8 max-w-5xl">
        <div className="space-y-6">
          {step === "welcome" && (
            <WelcomeSection onStart={handleStartQuestionnaire} />
          )}

          {step !== "welcome" && (
            <QuestionnaireForm onSubmit={handleQuestionnaireSubmit} />
          )}

          {(step === "professionals" || step === "calendar" || step === "confirmation") && (
            <ProfessionalsList
              professionals={MOCK_PROFESSIONALS}
              onSchedule={handleScheduleProfessional}
            />
          )}

          {(step === "calendar" || step === "confirmation") && selectedDate && (
            <div className="space-y-0">
              <CalendarGrid
                selectedDate={selectedDate}
                onSelectDate={handleSelectDate}
              />
              {selectedDate && (
                <div className="bg-card border-x border-b border-card-border rounded-b-lg p-6">
                  <TimeSlots
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={handleSelectTime}
                  />
                  <div className="mt-6 flex justify-end">
                    <Button
                      size="lg"
                      onClick={handleConfirmAppointment}
                      disabled={!selectedTime}
                      data-testid="button-confirm-appointment"
                    >
                      Confirmar Agendamento
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === "confirmation" && (
            <ConfirmationSection
              message={confirmationMessage}
              whatsappNumber={WHATSAPP_NUMBER}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
