"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SECTION_28_FORM } from "@/data/webinarContent";

const ROLE_OPTIONS = [
  "Student",
  "Fresher",
  "Working Professional",
  "Career Switcher",
  "Other",
];

interface RegistrationFormProps {
  idPrefix?: string;
}

export default function RegistrationForm({ idPrefix = "reg" }: RegistrationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("");
  const [workOrStudies, setWorkOrStudies] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address";
    }
    const digits = phone.replace(/\D/g, "");
    if (!/^[0-9]{10}$/.test(digits)) {
      nextErrors.phone = "Please enter a valid 10-digit WhatsApp number";
    }
    if (!city.trim()) {
      nextErrors.city = "Please enter your city";
    }
    if (!role) {
      nextErrors.role = "Please select an option";
    }
    if (!workOrStudies.trim()) {
      nextErrors.workOrStudies = "Please briefly describe your work or studies";
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    // TODO: Connect backend API, payment (UPI / Razorpay / Cashfree), and WhatsApp automation here.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[18px] border border-emerald-200 bg-emerald-50 p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h4 className="text-lg font-extrabold text-[#0B1F3A] break-words">
          Thank You, {name.trim()}!
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Your registration details for the TechLearns AI &amp; Machine Learning
          Career Masterclass (₹49) have been received.
        </p>
        <p className="mt-2 text-sm text-slate-600 break-words">
          We will send confirmation and your Zoom joining link to{" "}
          <span className="font-semibold text-[#0B1F3A] break-all">
            {email.trim()}
          </span>{" "}
          and{" "}
          <span className="font-semibold text-[#0B1F3A]">+91 {phone}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor={`${idPrefix}-name`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          Name
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          }}
          placeholder="Name"
          className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#5B2D90] focus:outline-none focus:ring-2 focus:ring-[#5B2D90]/20"
        />
        {errors.name && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          Email
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: "" }));
          }}
          placeholder="Email"
          className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#5B2D90] focus:outline-none focus:ring-2 focus:ring-[#5B2D90]/20"
        />
        {errors.email && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-phone`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          Phone No. (+91, WhatsApp number)
        </label>
        <div className="flex min-h-[44px] overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:border-[#5B2D90] focus-within:ring-2 focus-within:ring-[#5B2D90]/20">
          <span className="flex shrink-0 items-center border-r border-slate-200 bg-slate-50 px-3 text-base font-bold text-[#0B1F3A]">
            +91
          </span>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            placeholder="10-digit WhatsApp number"
            className="min-h-[44px] w-full min-w-0 bg-transparent px-3.5 py-2.5 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none"
          />
        </div>
        {errors.phone && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-city`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          Your City
        </label>
        <input
          id={`${idPrefix}-city`}
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (errors.city) setErrors((p) => ({ ...p, city: "" }));
          }}
          placeholder="Your City"
          className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#5B2D90] focus:outline-none focus:ring-2 focus:ring-[#5B2D90]/20"
        />
        {errors.city && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.city}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-role`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          What best describes you right now?
        </label>
        <select
          id={`${idPrefix}-role`}
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            if (errors.role) setErrors((p) => ({ ...p, role: "" }));
          }}
          className="min-h-[44px] w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#0B1F3A] focus:border-[#5B2D90] focus:outline-none focus:ring-2 focus:ring-[#5B2D90]/20"
        >
          <option value="" disabled>
            Select an option
          </option>
          {ROLE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.role && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.role}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-work`}
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F3A]"
        >
          What kind of work or studies are you currently involved in?
        </label>
        <textarea
          id={`${idPrefix}-work`}
          rows={3}
          value={workOrStudies}
          onChange={(e) => {
            setWorkOrStudies(e.target.value);
            if (errors.workOrStudies) {
              setErrors((p) => ({ ...p, workOrStudies: "" }));
            }
          }}
          placeholder="e.g. IT support, software development, data analysis, student"
          className="min-h-[88px] w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#5B2D90] focus:outline-none focus:ring-2 focus:ring-[#5B2D90]/20"
        />
        {errors.workOrStudies && (
          <p className="mt-1 text-xs font-medium text-red-600">
            {errors.workOrStudies}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A42BE] to-[#5B2D90] px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-[0_8px_24px_rgba(91,45,144,0.4)] transition hover:brightness-110 active:scale-[0.99]"
      >
        <span>{SECTION_28_FORM.submitLabel}</span>
        <ArrowRight className="h-4 w-4 shrink-0" />
      </button>
    </form>
  );
}
