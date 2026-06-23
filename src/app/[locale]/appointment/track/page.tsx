import { getAppointment } from '@/lib/db';

export default async function AppointmentTrackPage({ searchParams }: { searchParams: Promise<{ id?: string; mobile?: string }> }) {
  const { id, mobile } = await searchParams;
  const appointment = id ? await getAppointment(id) : null;
  
  const isVerified = appointment && mobile && appointment.mobile.trim() === mobile.trim();

  return (
    <main className="min-h-dvh bg-surface pt-28">
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Track Status</p>
        <h1 className="mt-3 font-display text-4xl font-black text-neutral-900">Appointment Status</h1>
        <form className="mt-8 flex flex-col gap-3 rounded-md bg-white p-5 shadow-minister sm:flex-row">
          <input name="id" defaultValue={id} placeholder="Enter Appointment ID" className="min-h-12 flex-1 rounded-md border px-4" required />
          <input name="mobile" defaultValue={mobile} placeholder="Enter Mobile Number" className="min-h-12 flex-1 rounded-md border px-4" required />
          <button type="submit" className="min-h-12 rounded-md bg-primary px-5 font-bold text-white">Track</button>
        </form>
        <div className="mt-8 rounded-md bg-white p-6 shadow-sm">
          {appointment ? (
            isVerified ? (
              <dl className="grid gap-4">
                <div><dt className="text-sm font-bold text-muted">Appointment ID</dt><dd className="mt-1 font-black text-primary">{appointment.appointmentId}</dd></div>
                <div><dt className="text-sm font-bold text-muted">Status</dt><dd className="mt-1 font-semibold">{appointment.status}</dd></div>
                <div><dt className="text-sm font-bold text-muted">Requested Date</dt><dd className="mt-1 font-semibold">{appointment.requestedDate}</dd></div>
                <div><dt className="text-sm font-bold text-muted">Preferred Time</dt><dd className="mt-1 font-semibold">{appointment.preferredTime}</dd></div>
                {appointment.status === 'Confirmed' && <div><dt className="text-sm font-bold text-muted">Approved Slot</dt><dd className="mt-1 font-semibold">{appointment.approvedDate} at {appointment.approvedTime}</dd></div>}
              </dl>
            ) : (
              <p className="font-bold text-danger">Verification failed. The mobile number entered does not match the record for this Appointment ID.</p>
            )
          ) : (
            <p className="text-muted">{id ? 'No appointment was found for this ID.' : 'Enter your Appointment ID and Mobile Number to track current status.'}</p>
          )}
        </div>
      </section>
    </main>
  );
}
