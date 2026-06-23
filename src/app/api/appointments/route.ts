import { NextRequest, NextResponse, after } from 'next/server';
import { generateAppointmentId } from '@/lib/appointment-id';
import { requireAdminApi } from '@/lib/auth';
import { createAppointment, listAppointments } from '@/lib/db';
import { acknowledgementEmail, sendEmail } from '@/lib/email';
import { rateLimit } from '@/lib/rate-limit';
import { logEvent } from '@/lib/logger';
import { appointmentCreateSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
    const limited = await rateLimit(`appointment:${ip}`, Number(process.env.RATE_LIMIT_MAX ?? 5), Number(process.env.RATE_LIMIT_WINDOW ?? 60) * 1000);
    if (!limited.allowed) return NextResponse.json({ error: 'Too many requests' }, { status: 429 });

    const json = await request.json();
    const parsed = appointmentCreateSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const appointment = await createAppointment({
      appointmentId: await generateAppointmentId(),
      ...parsed.data,
      status: 'Pending'
    });

    // Run email dispatching in the background, resolving response immediately
    after(async () => {
      try {
        await sendEmail(acknowledgementEmail(appointment));
      } catch (emailError) {
        console.error('[appointments:create:email]', emailError);
        logEvent('appointment.email_failed', { appointmentId: appointment.appointmentId, type: 'acknowledgement' });
      }
    });

    logEvent('appointment.created', { appointmentId: appointment.appointmentId, email: appointment.email });
    return NextResponse.json({ appointment }, { status: 201 });
  } catch (error) {
    console.error('[appointments:create]', error);
    return NextResponse.json({ error: 'Unable to create appointment' }, { status: 500 });
  }
}

export async function GET() {
  const session = await requireAdminApi();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ appointments: await listAppointments() });
}
