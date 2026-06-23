import { Resend } from 'resend';
import type { Appointment } from '@/types/appointment';
import { logEvent } from './logger';

type Mail = {
  to: string;
  subject: string;
  text: string;
  attachments?: Array<{ filename: string; content: Buffer }>;
};

export function acknowledgementEmail(appointment: Appointment): Mail {
  return {
    to: appointment.email,
    subject: 'Appointment Request Received',
    text: `Dear ${appointment.name},

Your appointment request has been successfully received.

Appointment ID: ${appointment.appointmentId}

Requested Date: ${appointment.requestedDate}

Preferred Time: ${appointment.preferredTime}

Your request is under review by the Minister's Office.

You will receive a confirmation email shortly.

Regards,
Minister's Office`
  };
}

export function confirmationEmail(appointment: Appointment): Mail {
  return {
    to: appointment.email,
    subject: 'Appointment Confirmed',
    text: `Dear ${appointment.name},

Your appointment request has been approved.

Appointment Details:

Appointment ID: ${appointment.appointmentId}

Date: ${appointment.approvedDate}

Time: ${appointment.approvedTime}

Vehicle Number: ${appointment.vehicleNumber || 'Not provided'}

Please arrive 15 minutes before the scheduled time and carry a valid ID card.

${appointment.specialInstructions ? `Special Instructions: ${appointment.specialInstructions}\n\n` : ''}Regards,
Minister's Office`
  };
}

export function rejectionEmail(appointment: Appointment): Mail {
  return {
    to: appointment.email,
    subject: 'Appointment Status Update',
    text: `Dear ${appointment.name},

We regret to inform you that your appointment request could not be accommodated.

Appointment ID: ${appointment.appointmentId}

Status: Not Confirmed

You may submit a fresh request for another date.

Regards,
Minister's Office`
  };
}

export async function sendEmail(mail: Mail) {
  if (!process.env.RESEND_API_KEY) {
    logEvent('email.dev', { to: mail.to, subject: mail.subject });
    return { ok: true, provider: 'console' };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const response = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? 'Minister Office <onboarding@resend.dev>',
    to: mail.to,
    subject: mail.subject,
    text: mail.text,
    attachments: mail.attachments?.map((attachment) => ({
      filename: attachment.filename,
      content: attachment.content
    }))
  });

  if (response.error) {
    logEvent('email.failed', { to: mail.to, subject: mail.subject, error: response.error.message });
    throw new Error('Email provider failed');
  }

  logEvent('email.sent', { to: mail.to, subject: mail.subject, provider: 'resend' });
  return { ok: true, provider: 'resend' };
}
