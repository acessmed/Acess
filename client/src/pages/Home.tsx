import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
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
import { speak } from "@/lib/speech";
import { getProfessionals, createAppointment } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import type { Professional } from "@shared/schema";

const WHATSAPP_NUMBER = "5511973096256";

interface QuestionnaireData {
  name: string;
  age: string;
  specialty: string;
  symptoms: string;
}

export default function Home() {
  const { toast } = useToast();
  const [step, setStep] = useState<"welcome" | "questionnaire" | "professionals" | "calendar" | "confirmation">("welcome");
  const [questionnaireData, setQuestionnaireData] = useState<QuestionnaireData | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const { data: professionals = [], isLoading } = useQuery({
    queryKey: ['/api/professionals'],
    queryFn: () => getProfessionals(),
    enabled: step !== "welcome",
  });

  const appointmentMutation = useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      toast({
        title: "Agendamento criado!",
        description: "Sua solicitação de agendamento foi registrada.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao agendar",
        description: "Não foi possível criar o agendamento. Tente novamente.",
        variant: "destructive",
      });
    },
  });

  const handleStartQuestionnaire = () => {
    setStep("questionnaire");
    speak("Iniciando o questionário. Por favor, informe seu nome, idade e especialidade desejada.");
  };

  const handleQuestionnaireSubmit = (data: QuestionnaireData) => {
    setQuestionnaireData(data);
    setStep("professionals");
  };

  useEffect(() => {
    if (step === "professionals" && professionals.length > 0) {
      speak(`Foram encontrados ${professionals.length} profissionais. Escolha um para ver agenda.`);
    }
  }, [step, professionals.length]);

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

  const handleConfirmAppointment = async () => {
    if (!selectedProfessional || !selectedDate || !selectedTime || !questionnaireData) {
      speak("Selecione profissional, dia e horário.");
      return;
    }

    const appointmentData = {
      patientName: questionnaireData.name,
      patientAge: parseInt(questionnaireData.age) || 0,
      specialty: questionnaireData.specialty,
      symptoms: questionnaireData.symptoms,
      professionalId: selectedProfessional.id,
      appointmentDate: format(selectedDate, "yyyy-MM-dd"),
      appointmentTime: selectedTime,
    };

    await appointmentMutation.mutateAsync(appointmentData);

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
            <>
              {isLoading ? (
                <div className="text-center py-12" data-testid="loading-professionals">
                  <p className="text-muted-foreground">Carregando profissionais...</p>
                </div>
              ) : professionals.length > 0 ? (
                <ProfessionalsList
                  professionals={professionals}
                  onSchedule={handleScheduleProfessional}
                />
              ) : (
                <div className="text-center py-12" data-testid="no-professionals">
                  <p className="text-muted-foreground">Nenhum profissional encontrado.</p>
                </div>
              )}
            </>
          )}

          {(step === "calendar" || step === "confirmation") && (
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
                      disabled={!selectedTime || appointmentMutation.isPending}
                      data-testid="button-confirm-appointment"
                    >
                      {appointmentMutation.isPending ? "Agendando..." : "Confirmar Agendamento"}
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
