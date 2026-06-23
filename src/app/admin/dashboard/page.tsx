import { requireAdmin } from '@/lib/auth';
import { getPaginatedAppointments } from '@/lib/db';
import { prisma } from '@/lib/prisma';
import { DashboardTable } from './DashboardTable';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

export default async function AdminDashboardPage({
  searchParams
}: {
  searchParams: Promise<{ query?: string; status?: string; sort?: string; page?: string }>
}) {
  await requireAdmin();

  const params = await searchParams;
  const currentQuery = params.query || '';
  const currentStatus = params.status || 'All';
  const currentSort = params.sort || 'newest';
  const currentPage = parseInt(params.page || '1', 10);
  const perPage = 10;

  // Run all counts and paginated queries in parallel at database level
  const [
    totalAppointmentsCount,
    totalCount,
    pendingCount,
    confirmedCount,
    rejectedCount,
    paginatedData
  ] = await Promise.all([
    prisma.appointment.count(),
    prisma.appointment.count(),
    prisma.appointment.count({ where: { status: 'Pending' } }),
    prisma.appointment.count({ where: { status: 'Confirmed' } }),
    prisma.appointment.count({ where: { status: 'Not Confirmed' } }),
    getPaginatedAppointments({
      query: currentQuery,
      status: currentStatus,
      sort: currentSort,
      page: currentPage,
      perPage
    })
  ]);

  const metrics = [
    {
      label: 'Total Appointments',
      value: totalCount,
      icon: Calendar,
      colorClass: 'text-white border-l-white/20 bg-neutral-900',
    },
    {
      label: 'Pending Appointments',
      value: pendingCount,
      icon: Clock,
      colorClass: 'text-accent border-l-accent bg-neutral-900',
    },
    {
      label: 'Confirmed Appointments',
      value: confirmedCount,
      icon: CheckCircle,
      colorClass: 'text-success border-l-success bg-neutral-900',
    },
    {
      label: 'Not Confirmed Appointments',
      value: rejectedCount,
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
          <DashboardTable 
            appointments={paginatedData.appointments} 
            total={paginatedData.total}
            currentQuery={currentQuery}
            currentStatus={currentStatus}
            currentSort={currentSort}
            currentPage={currentPage}
            totalAppointmentsCount={totalAppointmentsCount}
          />
        </div>
      </main>
    </div>
  );
}

