import type { Professional, Appointment, InsertAppointment } from "@shared/schema";

export async function getProfessionals(specialty?: string): Promise<Professional[]> {
  const url = specialty 
    ? `/api/professionals?specialty=${encodeURIComponent(specialty)}`
    : '/api/professionals';
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch professionals');
  }
  return response.json();
}

export async function createAppointment(data: InsertAppointment): Promise<Appointment> {
  const response = await fetch('/api/appointments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error('Failed to create appointment');
  }
  return response.json();
}
