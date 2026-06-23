'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { APPOINTMENT_SLOTS } from '@/config/appointment-slots';

type Errors = Record<string, string[] | undefined>;

export function AppointmentForm({ locale }: { locale: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setErrors({});
    setStatusMessage(null);
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get('name'),
      mobile: form.get('mobile'),
      email: form.get('email'),
      requestedDate: form.get('requestedDate'),
      preferredTime: form.get('preferredTime'),
      vehicleNumber: form.get('vehicleNumber'),
      visitorCount: form.get('visitorCount'),
      purpose: form.get('purpose'),
      organization: form.get('organization')
    };

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const text = await response.text();
      const result = text ? JSON.parse(text) : {};

      if (!response.ok) {
        setErrors(result.issues ?? { form: [result.error ?? 'Submission failed. Please try again.'] });
        return;
      }

      setStatusMessage('Appointment request submitted successfully. Redirecting...');
      router.push(`/${locale}/appointment/success?id=${encodeURIComponent(result.appointment.appointmentId)}`);
    } catch (error) {
      console.error('[appointment:submit]', error);
      setErrors({ form: ['We could not submit your request right now. Please check your connection and try again.'] });
    } finally {
      setSubmitting(false);
    }
  }

  const field = (name: string, label: string, input: React.ReactNode) => (
    <label className="grid gap-2 text-sm font-bold text-neutral-900">
      {label}
      {input}
      {errors[name]?.[0] && <span className="text-sm font-semibold text-danger">{errors[name]?.[0]}</span>}
    </label>
  );

  const inputClass = 'min-h-12 rounded-md border border-neutral-200 bg-white px-4 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-md bg-white p-5 shadow-minister md:grid-cols-2 md:p-8">
      {errors.form?.[0] && <p className="md:col-span-2 rounded-md bg-danger/10 p-3 font-bold text-danger">{errors.form[0]}</p>}
      {statusMessage && <p className="md:col-span-2 rounded-md bg-success/10 p-3 font-bold text-success" role="status" aria-live="polite">{statusMessage}</p>}
      {field('name', 'Name *', <input name="name" className={inputClass} required minLength={2} />)}
      {field('mobile', 'Mobile Number *', <input name="mobile" className={inputClass} required inputMode="tel" pattern="(\\+91)?[6-9][0-9]{9}" />)}
      {field('email', 'Email Address *', <input name="email" className={inputClass} required type="email" />)}
      {field('requestedDate', 'Requested Date *', <input name="requestedDate" className={inputClass} required type="date" />)}
      {field('preferredTime', 'Preferred Time *', (
        <select name="preferredTime" className={inputClass} required defaultValue="">
          <option value="" disabled>Select a preferred slot</option>
          {APPOINTMENT_SLOTS.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
      ))}
      {field('vehicleNumber', 'Vehicle Number (Optional)', <input name="vehicleNumber" className={inputClass} />)}
      {field('visitorCount', 'Number of Visitors *', <input name="visitorCount" className={inputClass} required type="number" min={1} max={20} defaultValue={1} />)}
      {field('organization', 'Organization / Address (Optional)', <input name="organization" className={inputClass} />)}
      <label className="grid gap-2 text-sm font-bold text-neutral-900 md:col-span-2">
        Purpose of Meeting *
        <textarea name="purpose" className={`${inputClass} min-h-32 py-3`} required minLength={10} />
        {errors.purpose?.[0] && <span className="text-sm font-semibold text-danger">{errors.purpose[0]}</span>}
      </label>
      <div className="md:col-span-2">
        <Button type="submit" variant="accent" size="lg" loading={submitting} disabled={submitting}>Submit Appointment Request</Button>
      </div>
    </form>
  );
}
