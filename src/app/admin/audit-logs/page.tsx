import { requireAdmin } from '@/lib/auth';
import { listAuditLogs } from '@/lib/db';
import { AdminHeader } from '@/components/layout/AdminHeader';
import { History } from 'lucide-react';

export default async function AuditLogsPage() {
  await requireAdmin();
  const logs = await listAuditLogs();

  return (
    <div className="min-h-dvh bg-neutral-950 text-white">
      <AdminHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Security & Administration</p>
          <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">Audit Logs</h1>
          <p className="mt-2 text-sm text-white/60">A secure, immutable trace of all administrative actions and system events.</p>
        </div>

        {logs.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-neutral-900 px-6 py-16 text-center shadow-minister">
            <History size={48} className="text-accent opacity-80" />
            <h3 className="mt-4 text-lg font-bold text-white">No Audit Logs</h3>
            <p className="mt-2 text-sm text-white/50 max-w-sm">
              No administrative activities or request traces have been recorded in the database yet.
            </p>
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-white/10 bg-neutral-900 p-5 shadow-minister">
            <div className="overflow-x-auto rounded-lg border border-white/5 bg-neutral-950">
              <table className="w-full min-w-[850px] text-left text-sm text-white">
                <thead className="border-b border-white/10 bg-neutral-900 text-xs font-bold uppercase tracking-wider text-white/70">
                  <tr>
                    {['Timestamp', 'Appointment ID', 'Action', 'Actor', 'Details'].map((heading) => (
                      <th key={heading} className="px-4 py-4 font-bold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {logs.map((log) => (
                    <tr key={log.id} className="transition hover:bg-white/[0.02]">
                      <td className="px-4 py-4 text-white/80 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'medium'
                        })}
                      </td>
                      <td className="px-4 py-4 font-bold text-accent">
                        {log.appointmentId}
                      </td>
                      <td className="px-4 py-4 font-semibold">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-bold ${
                          log.action.includes('Approve') || log.action.includes('Confirm')
                            ? 'bg-success/15 text-success'
                            : log.action.includes('Reject') || log.action.includes('Cancel')
                            ? 'bg-danger/15 text-danger'
                            : 'bg-accent/15 text-accent'
                        }`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-white/80 font-medium">{log.actor}</td>
                      <td className="px-4 py-4 text-white/60 max-w-xs truncate" title={log.details || ''}>
                        {log.details || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

