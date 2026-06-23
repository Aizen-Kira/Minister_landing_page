import { z } from 'zod';

const clean = (value: string) => value.trim().replace(/\s+/g, ' ');
const optionalClean = z.string().transform((value) => clean(value)).optional().or(z.literal('').transform(() => undefined));

export const appointmentCreateSchema = z.object({
  name: z.string().min(2, 'Name is required').max(120).transform(clean),
  mobile: z.string().regex(/^[6-9]\d{9}$|^\+91[6-9]\d{9}$/, 'Enter a valid Indian mobile number').transform(clean),
  email: z.email('Enter a valid email address').max(160).transform((value) => value.trim().toLowerCase()),
  requestedDate: z.string().refine((value) => {
    const date = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return !Number.isNaN(date.getTime()) && date >= today;
  }, 'Requested date must be today or later'),
  preferredTime: z.string().min(1, 'Preferred time is required').max(40).transform(clean),
  vehicleNumber: optionalClean,
  visitorCount: z.coerce.number().int().min(1).max(20),
  purpose: z.string().min(10, 'Purpose must be at least 10 characters').max(1000).transform(clean),
  organization: optionalClean
});

export const appointmentUpdateSchema = z.object({
  status: z.enum(['Confirmed', 'Not Confirmed']),
  approvedDate: z.string().optional(),
  approvedTime: z.string().optional(),
  specialInstructions: optionalClean
}).superRefine((value, ctx) => {
  if (value.status === 'Confirmed') {
    if (!value.approvedDate) ctx.addIssue({ code: 'custom', path: ['approvedDate'], message: 'Approved date is required' });
    if (!value.approvedTime) ctx.addIssue({ code: 'custom', path: ['approvedTime'], message: 'Approved time is required' });
  }
});

export type AppointmentCreateInput = z.infer<typeof appointmentCreateSchema>;
export type AppointmentUpdateInput = z.infer<typeof appointmentUpdateSchema>;
