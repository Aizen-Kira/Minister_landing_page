import type { Prisma } from '@prisma/client';
import { prisma } from './prisma';
import type { Appointment, AuditLog } from '@/types/appointment';
import { generateAppointmentId } from './appointment-id';

type AppointmentRow = Prisma.AppointmentGetPayload<Record<string, never>>;
type AuditLogRow = Prisma.AuditLogGetPayload<Record<string, never>>;

function dateOnly(date: Date | string | null | undefined) {
  if (!date) return undefined;
  return new Date(date).toISOString().slice(0, 10);
}

function toAppointment(row: AppointmentRow): Appointment {
  return {
    appointmentId: row.appointmentId,
    name: row.name,
    mobile: row.mobile,
    email: row.email,
    requestedDate: dateOnly(row.requestedDate) ?? '',
    preferredTime: row.preferredTime,
    vehicleNumber: row.vehicleNumber ?? undefined,
    visitorCount: row.visitorCount,
    purpose: row.purpose,
    organization: row.organization ?? undefined,
    status: row.status as Appointment['status'],
    approvedDate: dateOnly(row.approvedDate),
    approvedTime: row.approvedTime ?? undefined,
    specialInstructions: row.specialInstructions ?? undefined,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString()
  };
}

function toAuditLog(row: AuditLogRow): AuditLog {
  return {
    id: row.id,
    appointmentId: row.appointmentId,
    action: row.action,
    actor: row.userId ?? 'system',
    details: row.metadata ? JSON.stringify(row.metadata) : undefined,
    createdAt: row.createdAt.toISOString()
  };
}

export async function getPaginatedAppointments(params: {
  query?: string;
  status?: string;
  sort?: string;
  page?: number;
  perPage?: number;
}) {
  const page = params.page || 1;
  const perPage = params.perPage || 10;
  const offset = (page - 1) * perPage;

  // Build dynamic where filter
  const where: Prisma.AppointmentWhereInput = {};
  
  if (params.status && params.status !== 'All') {
    where.status = params.status;
  }

  if (params.query) {
    const q = params.query.trim();
    where.OR = [
      { appointmentId: { contains: q, mode: 'insensitive' } },
      { name: { contains: q, mode: 'insensitive' } },
      { mobile: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } }
    ];
  }

  // Build dynamic sort ordering
  let orderBy: Prisma.AppointmentOrderByWithRelationInput = { createdAt: 'desc' };
  if (params.sort === 'date') {
    orderBy = { requestedDate: 'asc' };
  } else if (params.sort === 'name') {
    orderBy = { name: 'asc' };
  }

  const [total, rows] = await Promise.all([
    prisma.appointment.count({ where }),
    prisma.appointment.findMany({
      where,
      orderBy,
      skip: offset,
      take: perPage
    })
  ]);

  return {
    total,
    appointments: rows.map(toAppointment)
  };
}

export async function listAppointments() {
  const rows = await prisma.appointment.findMany({ orderBy: { createdAt: 'desc' } });
  return rows.map(toAppointment);
}

export async function getAppointment(appointmentId: string) {
  const row = await prisma.appointment.findUnique({ where: { appointmentId } });
  return row ? toAppointment(row) : null;
}

export async function createAppointment(input: Omit<Appointment, 'createdAt' | 'updatedAt'>) {
  let attempts = 0;
  while (attempts < 5) {
    try {
      const row = await prisma.appointment.create({
        data: {
          appointmentId: input.appointmentId,
          name: input.name,
          mobile: input.mobile,
          email: input.email,
          requestedDate: new Date(input.requestedDate),
          preferredTime: input.preferredTime,
          vehicleNumber: input.vehicleNumber,
          visitorCount: input.visitorCount,
          purpose: input.purpose,
          organization: input.organization,
          status: input.status,
          auditLogs: {
            create: { action: 'CREATED', metadata: { actor: 'public' } }
          }
        }
      });
      return toAppointment(row);
    } catch (error: any) {
      if (error.code === 'P2002' && error.meta?.target?.includes('appointmentId')) {
        attempts++;
        input.appointmentId = await generateAppointmentId();
      } else {
        throw error;
      }
    }
  }
  throw new Error('Failed to generate a unique appointment ID after 5 attempts.');
}

export async function updateAppointment(appointmentId: string, patch: Partial<Appointment>, actor = 'admin') {
  const user = await prisma.user.findUnique({ where: { email: actor } });
  const isConfirmed = patch.status === 'Confirmed';
  const row = await prisma.appointment.update({
    where: { appointmentId },
    data: {
      status: patch.status,
      approvedDate: isConfirmed ? (patch.approvedDate ? new Date(patch.approvedDate) : null) : null,
      approvedTime: isConfirmed ? (patch.approvedTime || null) : null,
      specialInstructions: patch.specialInstructions,
      auditLogs: {
        create: {
          action: patch.status === 'Confirmed' ? 'CONFIRMED' : patch.status === 'Not Confirmed' ? 'REJECTED' : 'UPDATED',
          userId: user?.id,
          metadata: patch as Prisma.InputJsonValue
        }
      }
    }
  }).catch(() => null);

  return row ? toAppointment(row) : null;
}

export async function listAuditLogs() {
  const rows = await prisma.auditLog.findMany({ orderBy: { createdAt: 'desc' } });
  return rows.map(toAuditLog);
}

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}
