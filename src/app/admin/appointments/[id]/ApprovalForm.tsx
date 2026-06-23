'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import type { Appointment } from '@/types/appointment';
import { Check, X, AlertCircle } from 'lucide-react';

export function ApprovalForm({ appointment }: { appointment: Appointment }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'confirm' | 'reject' | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function submit(status: 'Confirmed' | 'Not Confirmed', formData: FormData) {
    setLoading(status === 'Confirmed' ? 'confirm' : 'reject');
    setError('');
    const response = await fetch(`/api/appointments/${appointment.appointmentId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        status,
        approvedDate: formData.get('approvedDate'),
        approvedTime: formData.get('approvedTime'),
        specialInstructions: formData.get('specialInstructions')
      })
    });
    const result = await response.json();
    setLoading(null);
    if (!response.ok) {
      setError(result.error ?? 'Update failed');
      return;
    }
    router.refresh();
  }

  const inputClass = 'min-h-11 rounded-md border border-white/10 bg-neutral-800 px-3 py-2 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/15 [color-scheme:dark]';

  return (
    <form 
      ref={formRef} 
      className="grid gap-5 rounded-xl border border-white/10 bg-neutral-900 p-6 shadow-minister" 
      onSubmit={async (e) => {
        e.preventDefault();
        if (formRef.current) {
          submit('Confirmed', new FormData(formRef.current));
        }
      }}
    >
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-white/50 border-b border-white/5 pb-3">
          Administrative Actions
        </h3>
      </div>

      {error && (
        <div className="flex items-start gap-2.5 rounded-lg border border-danger/20 bg-danger/10 p-3 text-sm font-bold text-danger">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4">
        <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-white/50">
          Approved Date
          <input 
            name="approvedDate" 
            type="date" 
            className={inputClass} 
            defaultValue={appointment.approvedDate} 
          />
        </label>
        
        <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-white/50">
          Approved Time
          <input 
            name="approvedTime" 
            type="time" 
            className={inputClass} 
            defaultValue={appointment.approvedTime} 
          />
        </label>
        
        <label className="grid gap-1.5 text-xs font-bold uppercase tracking-wider text-white/50">
          Special Instructions
          <textarea 
            name="specialInstructions" 
            className={`${inputClass} min-h-24 resize-none`} 
            defaultValue={appointment.specialInstructions} 
            placeholder="Add any special instructions or remarks..."
          />
        </label>
      </div>

      <div className="flex flex-col gap-3 pt-2">
        <Button 
          type="submit" 
          variant="accent" 
          className="w-full" 
          loading={loading === 'confirm'}
        >
          <Check size={16} />
          Approve & Notify
        </Button>
        <Button 
          type="button" 
          variant="primary" 
          className="w-full" 
          loading={loading === 'reject'} 
          onClick={() => {
            if (formRef.current) {
              submit('Not Confirmed', new FormData(formRef.current));
            }
          }}
        >
          <X size={16} />
          Reject & Notify
        </Button>
      </div>
    </form>
  );
}

