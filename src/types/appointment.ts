export const APPOINTMENT_STATUSES = ['Pending', 'Confirmed', 'Not Confirmed'] as const;

export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];

export type Appointment = {
  appointmentId: string;
  name: string;
  mobile: string;
  email: string;
  requestedDate: string;
  preferredTime: string;
  vehicleNumber?: string;
  visitorCount: number;
  purpose: string;
  organization?: string;
  status: AppointmentStatus;
  approvedDate?: string;
  approvedTime?: string;
  specialInstructions?: string;
  createdAt: string;
  updatedAt: string;
};

export type AuditLog = {
  id: string;
  appointmentId: string;
  action: string;
  actor: string;
  details?: string;
  createdAt: string;
};
