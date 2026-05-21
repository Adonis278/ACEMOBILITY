"use client";

import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { BookingData } from "@/lib/actions/submitBooking";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-sm text-[#FBFBFC] placeholder:text-[#9FA2A6] outline-none transition focus:border-[#07D0AD]";

const AGE_OPTIONS = [
  "Under 10",
  "10 – 12",
  "13 – 15",
  "16 – 18",
  "19 – 25",
  "26 – 35",
  "36 – 45",
  "46+",
];

type FormState = "idle" | "submitting" | "success" | "error";

const empty: BookingData = {
  name: "",
  email: "",
  phone: "",
  bookingType: "personal",
  organization: "",
  age: "",
  serviceInterest: "",
  preferredDate: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<BookingData>(empty);
  const [state, setState] = useState<FormState>("idle");
  const [bookingId, setBookingId] = useState<string | undefined>();
  const [errorMsg, setErrorMsg] = useState<string>("");

  function set(field: keyof BookingData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("submitting");
    setErrorMsg("");

    try {
      // 1. Write to Firestore from the client (client SDK pattern)
      const docRef = await addDoc(collection(db, "consultations"), {
        name: form.name,
        email: form.email,
        phone: form.phone,
        bookingType: form.bookingType,
        organization: form.organization || null,
        age: form.age,
        serviceInterest: form.serviceInterest,
        preferredDate: form.preferredDate || null,
        message: form.message,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      const id = docRef.id;
      setBookingId(id);

      setState("success");
      setForm(empty);
    } catch (err) {
      console.error("Booking error:", err);
      setErrorMsg("Failed to save your booking. Please check your connection and try again.");
      setState("error");
    }
  }

  // ── Confirmation screen ───────────────────────────────────────────────────
  if (state === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#07D0AD]/15 ring-2 ring-[#07D0AD]/40">
          <svg
            className="h-7 w-7 text-[#07D0AD]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-[#FBFBFC]">
            Booking confirmed!
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[rgba(251,251,252,0.72)]">
            Thank you for reaching out. We&apos;ll review your request and follow up within 24 hours.
          </p>
          {bookingId && (
            <p className="mt-3 text-xs text-[#9FA2A6]">
              Reference ID: <span className="font-mono text-[#07D0AD]">{bookingId}</span>
            </p>
          )}
        </div>
        <button
          onClick={() => { setState("idle"); setBookingId(undefined); }}
          className="mt-2 text-sm font-semibold text-[#07D0AD] underline-offset-2 hover:underline"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] p-6"
      aria-label="Consultation booking form"
    >
      {/* Name & Email */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Full Name <span className="text-[#07D0AD]">*</span>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Email <span className="text-[#07D0AD]">*</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </label>
      </div>

      {/* Phone & Booking type */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Phone <span className="text-[#07D0AD]">*</span>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="(555) 123-4567"
            className={inputClass}
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Booking For <span className="text-[#07D0AD]">*</span>
          <select
            required
            value={form.bookingType}
            onChange={(e) => set("bookingType", e.target.value)}
            className={inputClass}
          >
            <option value="personal">Personal / Individual</option>
            <option value="organization">Organization / Team</option>
          </select>
        </label>
      </div>

      {/* Organization name — shown only when bookingType is organization */}
      {form.bookingType === "organization" && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Organization Name <span className="text-[#07D0AD]">*</span>
          <input
            required
            type="text"
            value={form.organization}
            onChange={(e) => set("organization", e.target.value)}
            placeholder="School, gym, team or club name"
            className={inputClass}
          />
        </label>
      )}

      {/* Age & Service */}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Athlete Age <span className="text-[#07D0AD]">*</span>
          <select
            required
            value={form.age}
            onChange={(e) => set("age", e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Select age range
            </option>
            {AGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
          Service Interest <span className="text-[#07D0AD]">*</span>
          <select
            required
            value={form.serviceInterest}
            onChange={(e) => set("serviceInterest", e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            <option>Strength and Conditioning Coaching</option>
            <option>Mental Performance Consulting</option>
            <option>Tennis Performance Development</option>
            <option>School &amp; Youth Athletic Programs</option>
            <option>Gym Performance Partnerships</option>
          </select>
        </label>
      </div>

      {/* Preferred date */}
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
        Preferred Consultation Date
        <input
          type="date"
          value={form.preferredDate}
          onChange={(e) => set("preferredDate", e.target.value)}
          min={new Date().toISOString().split("T")[0]}
          className={inputClass}
        />
      </label>

      {/* Message */}
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#9FA2A6]">
        Message <span className="text-[#07D0AD]">*</span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Tell us about your goals and how we can help"
          className={inputClass}
        />
      </label>

      {/* Error */}
      {state === "error" && (
        <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-[#07D0AD] px-6 py-2.5 text-sm font-semibold text-[#030507] shadow-[0_0_0_1px_rgba(7,208,173,0.35),0_10px_28px_rgba(7,208,173,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(7,208,173,0.55),0_16px_36px_rgba(7,208,173,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "submitting" ? "Submitting…" : "Book Consultation"}
      </button>
    </form>
  );
}

