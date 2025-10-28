import {
  type Professional,
  type InsertProfessional,
  type Appointment,
  type InsertAppointment,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProfessionals(specialty?: string): Promise<Professional[]>;
  getProfessional(id: string): Promise<Professional | undefined>;
  createProfessional(professional: InsertProfessional): Promise<Professional>;
  
  getAppointments(): Promise<Appointment[]>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
}

export class MemStorage implements IStorage {
  private professionals: Map<string, Professional>;
  private appointments: Map<string, Appointment>;

  constructor() {
    this.professionals = new Map();
    this.appointments = new Map();
    this.seedProfessionals();
  }

  private seedProfessionals() {
    const professionalData: InsertProfessional[] = [
      {
        name: "Dr. Ana Flávia",
        specialty: "Clínica Geral",
        whatsappNumber: "5511973096256",
      },
      {
        name: "Dr. Nathállya",
        specialty: "Neurocirurgia",
        whatsappNumber: "5511973096256",
      },
      {
        name: "Dr. Yasmin",
        specialty: "Psicologia Infantil",
        whatsappNumber: "5511973096256",
      },
      {
        name: "Dr. Maria Eduarda",
        specialty: "Fisioterapia",
        whatsappNumber: "5511973096256",
      },
      {
        name: "Dr. Maria Eduarda",
        specialty: "Pediatria",
        whatsappNumber: "5511973096256",
      },
      {
        name: "Dr. Heloísa",
        specialty: "Odontologia",
        whatsappNumber: "5511973096256",
      },
    ];

    professionalData.forEach((data) => {
      const id = randomUUID();
      const professional: Professional = { ...data, id };
      this.professionals.set(id, professional);
    });
  }

  async getProfessionals(specialty?: string): Promise<Professional[]> {
    const allProfessionals = Array.from(this.professionals.values());
    if (!specialty) {
      return allProfessionals;
    }
    return allProfessionals.filter((p) => p.specialty === specialty);
  }

  async getProfessional(id: string): Promise<Professional | undefined> {
    return this.professionals.get(id);
  }

  async createProfessional(
    insertProfessional: InsertProfessional,
  ): Promise<Professional> {
    const id = randomUUID();
    const professional: Professional = { ...insertProfessional, id };
    this.professionals.set(id, professional);
    return professional;
  }

  async getAppointments(): Promise<Appointment[]> {
    return Array.from(this.appointments.values());
  }

  async getAppointment(id: string): Promise<Appointment | undefined> {
    return this.appointments.get(id);
  }

  async createAppointment(
    insertAppointment: InsertAppointment,
  ): Promise<Appointment> {
    const id = randomUUID();
    const appointment: Appointment = {
      ...insertAppointment,
      id,
      symptoms: insertAppointment.symptoms ?? null,
      professionalId: insertAppointment.professionalId ?? null,
      createdAt: new Date(),
    };
    this.appointments.set(id, appointment);
    return appointment;
  }
}

export const storage = new MemStorage();
