"use server";

import nodemailer from "nodemailer";

export interface BookingData {
  name: string;
  email: string;
  phone: string;
  bookingType: "personal" | "organization";
  organization?: string;
  age: string;
  serviceInterest: string;
  preferredDate?: string;
  message: string;
}

export interface NotifyResult {
  success: boolean;
  error?: string;
}

/**
 * Server action: fires email + SMS notifications after the client has
 * already saved the booking to Firestore and obtained a bookingId.
 */
export async function sendBookingNotification(
  data: BookingData,
  bookingId: string
): Promise<NotifyResult> {
  const smtpConfigured =
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_USER !== "your-gmail@gmail.com";

  // ── Email notification ────────────────────────────────────────────────────
  if (smtpConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const subject = `New Consultation Request — ${data.serviceInterest}`;
      const body = `
New consultation booking received on ACEMOBILITY.

──────────────────────────────
BOOKING ID: ${bookingId}
──────────────────────────────
Name:             ${data.name}
Email:            ${data.email}
Phone:            ${data.phone}
Booking Type:     ${data.bookingType === "organization" ? `Organization — ${data.organization ?? "N/A"}` : "Personal"}
Age:              ${data.age}
Service:          ${data.serviceInterest}
Preferred Date:   ${data.preferredDate || "Not specified"}
──────────────────────────────
Message:
${data.message}
──────────────────────────────

Reply to this email or call ${data.phone} to follow up.
      `.trim();

      await transporter.sendMail({
        from: `"ACEMOBILITY Bookings" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFICATION_EMAIL,
        subject,
        text: body,
      });
    } catch (err) {
      console.error("Email notification error:", err);
    }
  }

  // ── SMS notification (Twilio) ─────────────────────────────────────────────
  const twilioConfigured =
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_FROM_NUMBER &&
    process.env.TWILIO_FROM_NUMBER !== "+1XXXXXXXXXX";

  if (twilioConfigured) {
    try {
      const twilio = (await import("twilio")).default;
      const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
      await client.messages.create({
        body: `ACEMOBILITY: New consultation from ${data.name} for "${data.serviceInterest}". Phone: ${data.phone}. ID: ${bookingId}`,
        from: process.env.TWILIO_FROM_NUMBER,
        to: process.env.NOTIFICATION_PHONE!,
      });
    } catch (err) {
      console.error("SMS notification error:", err);
    }
  }

  return { success: true };
}

