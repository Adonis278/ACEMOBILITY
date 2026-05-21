import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { defineSecret } from "firebase-functions/params";
import * as admin from "firebase-admin";
import * as nodemailer from "nodemailer";

admin.initializeApp();

// ── Secrets (set via: firebase functions:secrets:set SECRET_NAME) ─────────────
const smtpUser = defineSecret("SMTP_USER");
const smtpPass = defineSecret("SMTP_PASS");
const twilioSid = defineSecret("TWILIO_ACCOUNT_SID");
const twilioToken = defineSecret("TWILIO_AUTH_TOKEN");
const twilioFrom = defineSecret("TWILIO_FROM_NUMBER");

const NOTIFICATION_EMAIL = "mlungisibukhosi@gmail.com";
const NOTIFICATION_PHONE = "+16189463898";

interface ConsultationData {
  name: string;
  email: string;
  phone: string;
  bookingType: "personal" | "organization";
  organization?: string | null;
  age: string;
  serviceInterest: string;
  preferredDate?: string | null;
  message: string;
  status: string;
}

/**
 * Fires whenever a new document is created in the consultations collection.
 * Sends an email to the admin and an SMS to the admin phone number.
 */
export const onNewConsultation = onDocumentCreated(
  {
    document: "consultations/{docId}",
    secrets: [smtpUser, smtpPass, twilioSid, twilioToken, twilioFrom],
  },
  async (event) => {
    const snap = event.data;
    if (!snap) return;

    const bookingId = event.params.docId;
    const data = snap.data() as ConsultationData;

    // ── Email notification ──────────────────────────────────────────────────
    const smtpUserVal = smtpUser.value();
    const smtpPassVal = smtpPass.value();

    if (smtpUserVal && smtpPassVal) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: smtpUserVal, pass: smtpPassVal },
        });

        const bookingLine =
          data.bookingType === "organization"
            ? `Organization — ${data.organization ?? "N/A"}`
            : "Personal";

        await transporter.sendMail({
          from: `"ACEMOBILITY Bookings" <${smtpUserVal}>`,
          to: NOTIFICATION_EMAIL,
          subject: `New Consultation Request — ${data.serviceInterest}`,
          text: [
            "New consultation booking received on ACEMOBILITY.",
            "",
            "──────────────────────────────",
            `BOOKING ID: ${bookingId}`,
            "──────────────────────────────",
            `Name:             ${data.name}`,
            `Email:            ${data.email}`,
            `Phone:            ${data.phone}`,
            `Booking Type:     ${bookingLine}`,
            `Age:              ${data.age}`,
            `Service:          ${data.serviceInterest}`,
            `Preferred Date:   ${data.preferredDate ?? "Not specified"}`,
            "──────────────────────────────",
            "Message:",
            data.message,
            "──────────────────────────────",
          ].join("\n"),
        });

        console.log(`Email sent for booking ${bookingId}`);
      } catch (err) {
        console.error("Email error:", err);
      }
    }

    // ── SMS notification (Twilio) ───────────────────────────────────────────
    const sid = twilioSid.value();
    const token = twilioToken.value();
    const from = twilioFrom.value();

    if (sid && token && from) {
      try {
        const twilio = require("twilio")(sid, token);
        await twilio.messages.create({
          body: `ACEMOBILITY: New consultation from ${data.name} for "${data.serviceInterest}". Phone: ${data.phone}. ID: ${bookingId}`,
          from,
          to: NOTIFICATION_PHONE,
        });
        console.log(`SMS sent for booking ${bookingId}`);
      } catch (err) {
        console.error("SMS error:", err);
      }
    }
  }
);
