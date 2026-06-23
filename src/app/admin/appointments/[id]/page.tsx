import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { getAppointment } from '@/lib/db';
import { ApprovalForm } from './ApprovalForm';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { ArrowLeft, FileDown, Calendar, Clock, User, Phone, Tag } from 'lucide-react';
import type { Appointment } from '@/types/appointment';

function StatusBadge({ status }: { status: Appointment['status'] }) {
  const styles = {
    'Pending': 'bg-accent/10 text-accent border-accent/25',
    'Confirmed': 'bg-success/10 text-success border-success/25',
    'Not Confirmed': 'bg-danger/10 text-danger border-danger/25',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${styles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default async function AppointmentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const appointment = await getAppointment(decodeURIComponent(id));
  if (!appointment) notFound();

  return (
    <div className="min-h-dvh bg-neutral-950 text-white">
      <AdminHeader />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <Link 
          href="/admin/dashboard" 
          className="inline-flex items-center gap-2 text-sm font-bold text-white/60 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Page Title */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Appointment Review</p>
            <h1 className="mt-1 text-2xl font-black text-white sm:text-3xl">Details for {appointment.appointmentId}</h1>
          </div>
          {appointment.status === 'Confirmed' ? (
            <a 
              href={`/api/appointments/${appointment.appointmentId}/pass`} 
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-5 font-bold text-neutral-900 transition hover:bg-accent/80"
            >
              <FileDown size={18} />
              Download PDF Pass
            </a>
          ) : null}
        </div>

        {/* Appointment Summary Card */}
        <div className="mt-8 rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-minister">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/50 border-b border-white/5 pb-3">
            Appointment Summary Card
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <Tag className="mt-0.5 text-accent opacity-80" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Appointment ID</p>
                <p className="mt-1 font-bold text-accent">{appointment.appointmentId}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <User className="mt-0.5 text-accent opacity-80" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Citizen Name</p>
                <p className="mt-1 font-bold text-white">{appointment.name}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 text-accent opacity-80" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Mobile Number</p>
                <p className="mt-1 font-bold text-white">{appointment.mobile}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="mt-0.5 text-accent opacity-80" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Requested Date</p>
                <p className="mt-1 font-semibold text-white">{appointment.requestedDate}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 text-accent opacity-80" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Requested Time</p>
                <p className="mt-1 font-semibold text-white">{appointment.preferredTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1">
                <StatusBadge status={appointment.status} />
              </div>
              <div className="ml-2">
                <p className="text-xs font-bold uppercase tracking-wider text-white/40">Status</p>
                <p className="mt-0.5 text-sm font-semibold text-white">{appointment.status}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid & Actions */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {/* Main Info Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-minister">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white/50 border-b border-white/5 pb-3">
                Citizen Details & Request Information
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  ['Email Address', appointment.email],
                  ['Vehicle Number', appointment.vehicleNumber || '-'],
                  ['Number of Visitors', appointment.visitorCount],
                  ['Organization / Address', appointment.organization || '-']
                ].map(([label, value]) => (
                  <div key={label} className={label === 'Organization / Address' ? 'sm:col-span-2' : ''}>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/40">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/40">Purpose of Appointment</p>
                  <div className="mt-2 rounded-md bg-neutral-950 p-4 border border-white/5 text-sm leading-relaxed text-white/80 whitespace-pre-wrap">
                    {appointment.purpose}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Form Column */}
          <div className="md:col-span-1">
            <ApprovalForm appointment={appointment} />
          </div>
        </div>
      </main>
    </div>
  );
}

