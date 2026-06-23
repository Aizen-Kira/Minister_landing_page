import { AppointmentForm } from './AppointmentForm';

export default async function AppointmentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return (
    <main className="min-h-dvh bg-surface pt-28">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Minister&apos;s Office</p>
        <h1 className="mt-3 font-display text-4xl font-black text-neutral-900 md:text-6xl">Request an Appointment</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
          Submit your request to the Minister&apos;s Office. You will receive an Appointment ID after successful submission.
      </p>
        <div className="mt-8">
          <AppointmentForm locale={locale} />
        </div>
      </section>
    </main>
  );
}
