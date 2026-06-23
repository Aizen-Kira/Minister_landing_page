import { NextRequest, NextResponse, after } from 'next/server';
import { requireAdminApi } from '@/lib/auth';
import { getAppointment, updateAppointment } from '@/lib/db';
import { confirmationEmail, rejectionEmail, sendEmail } from '@/lib/email';
import { logEvent } from '@/lib/logger';
import { appointmentUpdateSchema } from '@/lib/validation';
import { generateAppointmentPass } from '@/lib/pdf-pass';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdminApi();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const appointment = await getAppointment(decodeURIComponent(id));
  if (!appointment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ appointment });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdminApi();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const parsed = appointmentUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', issues: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { id } = await params;
    const appointment = await updateAppointment(decodeURIComponent(id), parsed.data, session.email);
    if (!appointment) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // Defer CPU-bound PDF pass generation and network-bound email delivery to the background
    after(async () => {
      try {
        if (appointment.status === 'Confirmed') {
          const pass = await generateAppointmentPass(appointment);
          await sendEmail({
            ...confirmationEmail(appointment),
            attachments: [{ filename: `${appointment.appointmentId}-pass.pdf`, content: pass }]
          });
        } else {
          await sendEmail(rejectionEmail(appointment));
        }
      } catch (emailError) {
        console.error('[appointments:update:email]', emailError);
        logEvent('appointment.email_failed', { 
          appointmentId: appointment.appointmentId, 
          type: appointment.status === 'Confirmed' ? 'confirmation' : 'rejection' 
        });
      }
    });

    logEvent('appointment.updated', { appointmentId: appointment.appointmentId, status: appointment.status, actor: session.email });
    return NextResponse.json({ appointment });
  } catch (error) {
    console.error('[appointments:update]', error);
    return NextResponse.json({ error: 'Unable to update appointment' }, { status: 500 });
  }
}
