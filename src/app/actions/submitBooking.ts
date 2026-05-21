"use server";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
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

export interface BookingResult {
  success: boolean;
  error?: string;
  bookingId?: string;
}

export async function submitBooking(data: BookingData): Promise<BookingResult> {
  // ── 1. Save to Firestore ──────────────────────────────────────────────────
  let bookingId: string | undefined;
  try {
    const docRef = await addDoc(collection(db, "consultations"), {
      name: data.name,
      email: data.email,
      phone: data.phone,
      bookingType: data.bookingType,
      organization: data.organization ?? null,
      age: data.age,
      serviceInterest: data.serviceInterest,
      preferredDate: data.preferredDate ?? null,
      message: data.message,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    bookingId = docRef.id;
  } catch (err) {
    console.error("Firestore write error:", err);
    return { success: false, error: "Failed to save your booking. Please try again." };
  }

  // ── 2. Send email notification ────────────────────────────────────────────
  const smtpConfigured =
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_USER !== "your-gmail@gmail.com";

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
      // Non-fatal — booking is already saved; log and continue
      console.error("Email notification error:", err);
    }
  }

  // ── 3. Send SMS notification (Twilio) ─────────────────────────────────────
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
      // Non-fatal — booking is already saved; log and continue
      console.error("SMS notification error:", err);
    }
  }

  return { success: true, bookingId };
}
