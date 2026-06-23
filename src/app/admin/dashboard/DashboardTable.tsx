'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Appointment, AppointmentStatus } from '@/types/appointment';
import { Search, Inbox, Eye, CalendarOff } from 'lucide-react';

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

export function DashboardTable({ appointments }: { appointments: Appointment[] }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'All' | AppointmentStatus>('All');
  const [sort, setSort] = useState<'newest' | 'date' | 'name'>('newest');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const rows = useMemo(() => {
    const filtered = appointments.filter((item) => {
      const haystack = `${item.appointmentId} ${item.name} ${item.mobile} ${item.email}`.toLowerCase();
      return haystack.includes(query.toLowerCase()) && (status === 'All' || item.status === status);
    });
    filtered.sort((a, b) => {
      if (sort === 'date') return a.requestedDate.localeCompare(b.requestedDate);
      if (sort === 'name') return a.name.localeCompare(b.name);
      return b.createdAt.localeCompare(a.createdAt);
    });
    return filtered;
  }, [appointments, query, sort, status]);

  const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
  const pageRows = rows.slice((page - 1) * perPage, page * perPage);

  const inputClass = 'min-h-11 rounded-md border border-white/10 bg-neutral-800 px-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15';

  if (appointments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-neutral-900 px-6 py-16 text-center shadow-minister">
        <CalendarOff size={48} className="text-accent opacity-80" />
        <h3 className="mt-4 text-lg font-bold text-white">No Appointments</h3>
        <p className="mt-2 text-sm text-white/50 max-w-sm">
          No appointments have been requested yet. New submissions will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-neutral-900 p-5 shadow-minister">
      {/* Filters Bar */}
      <div className="grid gap-3 md:grid-cols-3">
        <div className="relative">
          <input 
            value={query} 
            onChange={(event) => { setQuery(event.target.value); setPage(1); }} 
            placeholder="Search name, mobile, ID..." 
            className={`${inputClass} w-full pl-9`} 
          />
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
        </div>
        <select 
          value={status} 
          onChange={(event) => { setStatus(event.target.value as 'All' | AppointmentStatus); setPage(1); }} 
          className={inputClass}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Not Confirmed">Not Confirmed</option>
        </select>
        <select 
          value={sort} 
          onChange={(event) => setSort(event.target.value as 'newest' | 'date' | 'name')} 
          className={inputClass}
        >
          <option value="newest">Sort: Newest</option>
          <option value="date">Sort: Requested Date</option>
          <option value="name">Sort: Citizen Name</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="mt-5 overflow-x-auto rounded-lg border border-white/5 bg-neutral-950">
        <table className="w-full min-w-[950px] text-left text-sm text-white">
          <thead className="border-b border-white/10 bg-neutral-900 text-xs font-bold uppercase tracking-wider text-white/70">
            <tr>
              {['Appointment ID', 'Name', 'Mobile Number', 'Email', 'Requested Date', 'Preferred Time', 'Vehicle Number', 'Status', 'Action'].map((heading) => (
                <th key={heading} className="px-4 py-4 font-bold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Inbox size={40} className="text-white/30" />
                    <p className="mt-3 font-bold text-white/70">No matching appointments found</p>
                    <p className="text-xs text-white/40">Try broadening your search query or reset your filters.</p>
                  </div>
                </td>
              </tr>
            ) : (
              pageRows.map((item) => (
                <tr key={item.appointmentId} className="transition hover:bg-white/[0.02]">
                  <td className="px-4 py-4 font-bold text-accent">{item.appointmentId}</td>
                  <td className="px-4 py-4 font-semibold">{item.name}</td>
                  <td className="px-4 py-4 text-white/80">{item.mobile}</td>
                  <td className="px-4 py-4 text-white/80">{item.email}</td>
                  <td className="px-4 py-4 text-white/80">{item.requestedDate}</td>
                  <td className="px-4 py-4 text-white/80">{item.preferredTime}</td>
                  <td className="px-4 py-4 text-white/80">{item.vehicleNumber || '-'}</td>
                  <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
                  <td className="px-4 py-4">
                    <Link 
                      className="inline-flex min-h-9 items-center gap-1 rounded-md bg-white/5 px-3 py-1 font-bold text-white transition hover:bg-accent hover:text-neutral-900" 
                      href={`/admin/appointments/${item.appointmentId}`}
                    >
                      <Eye size={14} />
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-white/60">Page {page} of {totalPages} ({rows.length} total items)</p>
        <div className="flex gap-2">
          <button 
            className="min-h-10 rounded-md bg-white/5 px-4 font-bold text-white transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-40" 
            disabled={page === 1} 
            onClick={() => setPage((value) => value - 1)}
          >
            Previous
          </button>
          <button 
            className="min-h-10 rounded-md bg-white/5 px-4 font-bold text-white transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-40" 
            disabled={page === totalPages} 
            onClick={() => setPage((value) => value + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
