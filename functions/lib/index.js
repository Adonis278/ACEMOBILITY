"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onNewConsultation = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const params_1 = require("firebase-functions/params");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");
admin.initializeApp();
// ── Secrets (set via: firebase functions:secrets:set SECRET_NAME) ─────────────
const smtpUser = (0, params_1.defineSecret)("SMTP_USER");
const smtpPass = (0, params_1.defineSecret)("SMTP_PASS");
const twilioSid = (0, params_1.defineSecret)("TWILIO_ACCOUNT_SID");
const twilioToken = (0, params_1.defineSecret)("TWILIO_AUTH_TOKEN");
const twilioFrom = (0, params_1.defineSecret)("TWILIO_FROM_NUMBER");
const NOTIFICATION_EMAIL = "mlungisibukhosi@gmail.com";
const NOTIFICATION_PHONE = "+16189463898";
/**
 * Fires whenever a new document is created in the consultations collection.
 * Sends an email to the admin and an SMS to the admin phone number.
 */
exports.onNewConsultation = (0, firestore_1.onDocumentCreated)({
    document: "consultations/{docId}",
    secrets: [smtpUser, smtpPass, twilioSid, twilioToken, twilioFrom],
}, async (event) => {
    var _a, _b;
    const snap = event.data;
    if (!snap)
        return;
    const bookingId = event.params.docId;
    const data = snap.data();
    // ── Email notification ──────────────────────────────────────────────────
    const smtpUserVal = smtpUser.value();
    const smtpPassVal = smtpPass.value();
    if (smtpUserVal && smtpPassVal) {
        try {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: { user: smtpUserVal, pass: smtpPassVal },
            });
            const bookingLine = data.bookingType === "organization"
                ? `Organization — ${(_a = data.organization) !== null && _a !== void 0 ? _a : "N/A"}`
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
                    `Preferred Date:   ${(_b = data.preferredDate) !== null && _b !== void 0 ? _b : "Not specified"}`,
                    "──────────────────────────────",
                    "Message:",
                    data.message,
                    "──────────────────────────────",
                ].join("\n"),
            });
            console.log(`Email sent for booking ${bookingId}`);
        }
        catch (err) {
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
        }
        catch (err) {
            console.error("SMS error:", err);
        }
    }
});
//# sourceMappingURL=index.js.map