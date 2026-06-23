import Link from 'next/link';
import { getAppointment } from '@/lib/db';

export default async function AppointmentSuccessPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ id?: string }> }) {
  const { locale } = await params;
  const { id } = await searchParams;
  const appointment = id ? await getAppointment(id) : null;

  return (
    <main className="min-h-dvh bg-neutral-900 pt-28 text-white">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-md border border-accent/30 bg-white/10 p-8 backdrop-blur">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">Request Received</p>
          <h1 className="mt-3 text-4xl font-black">Appointment Submitted</h1>
          {appointment ? (
            <>
              <dl className="mt-8 grid gap-4 text-lg">
              <div><dt className="text-white/60">Appointment ID</dt><dd className="font-black text-accent">{appointment.appointmentId}</dd></div>
              <div><dt className="text-white/60">Submission Timestamp</dt><dd>{new Date(appointment.createdAt).toLocaleString('en-IN')}</dd></div>
              <div><dt className="text-white/60">Current Status</dt><dd>{appointment.status}</dd></div>
              </dl>
              <div className="mt-8">
                <Link href={`/${locale}/appointment/track?id=${encodeURIComponent(appointment.appointmentId)}`} className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 font-bold text-neutral-900">Track This Appointment</Link>
              </div>
            </>
          ) : (
            <p className="mt-6 text-white/75">Appointment details were not found. Please contact the office with your registered email address.</p>
          )}
        </div>
      </section>
    </main>
  );
}
