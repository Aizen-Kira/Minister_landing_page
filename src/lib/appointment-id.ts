import { prisma } from './prisma';

export async function generateAppointmentId() {
  const year = new Date().getFullYear();
  const prefix = `APT-${year}-`;
  const count = await prisma.appointment.count({
    where: {
      appointmentId: {
        startsWith: prefix
      }
    }
  });
  return `${prefix}${String(count + 1).padStart(6, '0')}`;
}
