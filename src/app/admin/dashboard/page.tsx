import { requireAdmin } from '@/lib/auth';
import { listAppointments } from '@/lib/db';
import { DashboardTable } from './DashboardTable';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

export default async function AdminDashboardPage() {
  await requireAdmin();
  const appointments = await listAppointments();

  const metrics = [
    {
      label: 'Total Appointments',
      value: appointments.length,
      icon: Calendar,
      colorClass: 'text-white border-l-white/20 bg-neutral-900',
    },
    {
      label: 'Pending Appointments',
      value: appointments.filter((item) => item.status === 'Pending').length,
      icon: Clock,
      colorClass: 'text-accent border-l-accent bg-neutral-900',
    },
    {
      label: 'Confirmed Appointments',
      value: appointments.filter((item) => item.status === 'Confirmed').length,
      icon: CheckCircle,
      colorClass: 'text-success border-l-success bg-neutral-900',
    },
    {
      label: 'Not Confirmed Appointments',
      value: appointments.filter((item) => item.status === 'Not Confirmed').length,
      icon: XCircle,
      colorClass: 'text-danger border-l-danger bg-neutral-900',
    }
  ];

  return (
    <div className="min-h-dvh bg-neutral-950 text-white">
      <AdminHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Administration Portal</p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">Dashboard</h1>
        </div>
        
        {/* Statistics Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.label} 
                className={`rounded-lg border-l-4 p-5 shadow-lg border border-white/5 ${item.colorClass}`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-white/50">{item.label}</p>
                  <Icon size={20} className="opacity-70" />
                </div>
                <p className="mt-2 text-3xl font-black">{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* Dashboard Table */}
        <div className="mt-8">
          <DashboardTable appointments={appointments} />
        </div>
      </main>
    </div>
  );
}
