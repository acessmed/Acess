import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Volume2 } from "lucide-react";
import { specialties } from "@shared/schema";

interface QuestionnaireData {
  name: string;
  age: string;
  specialty: string;
  symptoms: string;
}

interface QuestionnaireFormProps {
  onSubmit: (data: QuestionnaireData) => void;
}

export default function QuestionnaireForm({ onSubmit }: QuestionnaireFormProps) {
  const [formData, setFormData] = useState<QuestionnaireData>({
    name: "",
    age: "",
    specialty: "",
    symptoms: "",
  });

  const speak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSpeakForm = () => {
    const text = `Nome: ${formData.name || "Nome não informado"}. Idade: ${formData.age || "Idade não informada"}. Especialidade: ${formData.specialty || "Especialidade não selecionada"}.`;
    speak(text);
  };

  const handleSubmit = () => {
    if (!formData.specialty) {
      speak("Por favor selecione a especialidade.");
      return;
    }
    onSubmit(formData);
  };

  return (
    <Card className="p-6 md:p-8">
      <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-questionnaire-title">
        Questionário Pré-Consulta
      </h3>
      <div className="space-y-5">
        <div>
          <Label htmlFor="nome" className="text-sm font-medium">
            Nome completo
          </Label>
          <Input
            id="nome"
            type="text"
            placeholder="Seu nome"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-2"
            data-testid="input-name"
          />
        </div>

        <div>
          <Label htmlFor="idade" className="text-sm font-medium">
            Idade
          </Label>
          <Input
            id="idade"
            type="number"
            min="0"
            placeholder="Sua idade"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="mt-2"
            data-testid="input-age"
          />
        </div>

        <div>
          <Label htmlFor="especialidade" className="text-sm font-medium">
            Especialidade
          </Label>
          <Select
            value={formData.specialty}
            onValueChange={(value) => setFormData({ ...formData, specialty: value })}
          >
            <SelectTrigger className="mt-2" data-testid="select-specialty">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              {specialties.map((specialty) => (
                <SelectItem key={specialty} value={specialty}>
                  {specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="sintomas" className="text-sm font-medium">
            Sintomas (resumo)
          </Label>
          <Textarea
            id="sintomas"
            rows={3}
            placeholder="Descreva brevemente..."
            value={formData.symptoms}
            onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
            className="mt-2 resize-none"
            data-testid="textarea-symptoms"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={handleSpeakForm}
            className="gap-2"
            data-testid="button-speak-form"
          >
            <Volume2 className="h-4 w-4" />
            Ouvir formulário
          </Button>
          <Button
            onClick={handleSubmit}
            className="gap-2"
            data-testid="button-search-professionals"
          >
            Procurar profissionais
          </Button>
        </div>
      </div>
    </Card>
  );
}
