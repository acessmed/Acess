import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const professionals = pgTable("professionals", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  specialty: text("specialty").notNull(),
  whatsappNumber: text("whatsapp_number").notNull(),
});

export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey(),
  patientName: text("patient_name").notNull(),
  patientAge: integer("patient_age").notNull(),
  specialty: text("specialty").notNull(),
  symptoms: text("symptoms"),
  professionalId: varchar("professional_id").references(() => professionals.id),
  appointmentDate: text("appointment_date").notNull(),
  appointmentTime: text("appointment_time").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProfessionalSchema = createInsertSchema(professionals).omit({
  id: true,
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
});

export type Professional = typeof professionals.$inferSelect;
export type InsertProfessional = z.infer<typeof insertProfessionalSchema>;
export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;

export const specialties = [
  "Clínica Geral",
  "Neurocirurgia",
  "Psicologia Infantil",
  "Fisioterapia",
  "Pediatria",
  "Odontologia",
] as const;
