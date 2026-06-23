import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/auth';
import { getAppointment } from '@/lib/db';
import { generateAppointmentPass } from '@/lib/pdf-pass';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdminApi();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const appointment = await getAppointment(decodeURIComponent(id));
  if (!appointment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (appointment.status !== 'Confirmed') return NextResponse.json({ error: 'Pass is available only for confirmed appointments' }, { status: 400 });

  const pdf = await generateAppointmentPass(appointment);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${appointment.appointmentId}-pass.pdf"`
    }
  });
}
