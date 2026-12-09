"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Users,
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  ArrowRight,
  Copy,
  Check,
  Tag,
  Zap,
  Code2,
  AlertCircle,
} from "lucide-react";

interface EventData {
  title?: string;
  venue?: string;
  category?: string;
  status?: string;
  registrationEnabled?: boolean;
  registrationStartDate?: string;
  registrationEndDate?: string;
}

interface SubmissionPass {
  candidateName: string;
  email: string;
  phone: string;
  eventTitle: string;
  eventCode: string;
  seatId: string;
  registeredAt: string;
}
import { API_BASE } from "../../../admin/admin-api";
import { z } from "zod";
import { detectRegistrationSource, getUtmParameters } from "@/lib/detectRegistrationSource";

// Zod Schema for Registration Validation
const eventRegistrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Please enter your full name")
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Name must not exceed 80 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
  experience: z
    .string()
    .min(1, "Please select total work experience"),
  consent: z
    .boolean()
    .refine((val) => val === true, {
      message: "Please agree to communication policy to proceed",
    }),
});

// Country codes matching AppForm.tsx
const COUNTRY_CODES = [
  { code: "+91", country: "India", label: "IN +91" },
  { code: "+1", country: "USA / Canada", label: "US +1" },
  { code: "+44", country: "United Kingdom", label: "UK +44" },
  { code: "+971", country: "UAE", label: "UAE +971" },
  { code: "+65", country: "Singapore", label: "SG +65" },
  { code: "+61", country: "Australia", label: "AU +61" },
  { code: "+49", country: "Germany", label: "DE +49" },
  { code: "+33", country: "France", label: "FR +33" },
  { code: "+966", country: "Saudi Arabia", label: "SA +966" },
  { code: "+974", country: "Qatar", label: "QA +974" },
  { code: "+60", country: "Malaysia", label: "MY +60" },
  { code: "+81", country: "Japan", label: "JP +81" },
  { code: "+977", country: "Nepal", label: "NP +977" },
  { code: "+880", country: "Bangladesh", label: "BD +880" },
];

// Work / Coding Experience dropdown options exactly matching AppForm.tsx
const EXPERIENCE_OPTIONS = [
  "0 - 1 years",
  "1 - 2 years",
  "2 - 4 years",
  "4 - 7 years",
  "7+ years",
];

export default function EventRegistrationFloatingPage({
  params,
}: {
  params: Promise<{ eventCode: string }>;
}) {
  const unwrappedParams = use(params);
  const eventCode = unwrappedParams.eventCode;
  const router = useRouter();

  // Event State
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [loadingEvent, setLoadingEvent] = useState<boolean>(true);
  const [eventError, setEventError] = useState<string>("");

  useEffect(() => {
    let isMounted = true;
    const fetchEvent = async () => {
      try {
        setLoadingEvent(true);
        setEventError("");
        const resolvedApiBase =
          API_BASE ||
          (typeof window !== "undefined" && window.location.hostname === "localhost"
            ? "http://localhost:4000/api"
            : "/api");
        const res = await fetch(`${resolvedApiBase}/events/${encodeURIComponent(eventCode)}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error("This event could not be found or has been removed.");
          }
          throw new Error("Unable to load event details. Please try again later.");
        }
        const data = await res.json();
        if (isMounted) {
          setEventData(data);
          const isLive = String(data.status || "").toLowerCase() === "live";
          if (!isLive) {
            setEventError("This event registration link is currently inactive. Registrations are only allowed when the event status is Live.");
          } else if (!data.registrationEnabled) {
            setEventError("Registrations are currently paused by the organizer.");
          } else if (data.registrationStartDate && new Date() < new Date(data.registrationStartDate)) {
            setEventError("Registration for this event has not opened yet.");
          } else if (data.registrationEndDate && new Date() > new Date(data.registrationEndDate)) {
            setEventError("Registration deadline for this event has passed.");
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          setEventError(err instanceof Error ? err.message : "Event not found or unavailable.");
        }
      } finally {
        if (isMounted) {
          setLoadingEvent(false);
        }
      }
    };
    if (eventCode) {
      fetchEvent();
    }
    return () => {
      isMounted = false;
    };
  }, [eventCode]);

  // Form Fields: ONLY Name, Email, Phone Number, Experience
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("+91");
  const [phone, setPhone] = useState<string>("");
  const [experience, setExperience] = useState<string>("");
  const [consent, setConsent] = useState<boolean>(true);
  const [regSource] = useState<string>(() => detectRegistrationSource() || "website");

  // Status & Validation
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submissionPass, setSubmissionPass] = useState<SubmissionPass | null>(null);
  const [isPassCopied, setIsPassCopied] = useState<boolean>(false);

  // Copy Pass Handlers
  const handleCopyPassId = () => {
    if (!submissionPass?.seatId) return;
    navigator.clipboard?.writeText(submissionPass.seatId);
    setIsPassCopied(true);
    setTimeout(() => setIsPassCopied(false), 2000);
  };

  const handleCopyFullPass = () => {
    if (!submissionPass) return;
    const text = `🎟️ TechLearns Event Seat Pass\n━━━━━━━━━━━━━━━━━━━━\nCandidate Name: ${submissionPass.candidateName || fullName}\nPass ID: ${submissionPass.seatId}\nEvent: ${submissionPass.eventTitle || displayTitle} (${submissionPass.eventCode || eventCode})\nAccess: 100% Free Pass\nEmail: ${submissionPass.email || email}\nPhone: ${submissionPass.phone || phone}`;
    navigator.clipboard?.writeText(text);
    setIsPassCopied(true);
    setTimeout(() => setIsPassCopied(false), 2000);
  };

  // Handle Close (Return to homepage or previous safe page)
  const handleClose = () => {
    if (
      typeof window !== "undefined" &&
      window.history.length > 1 &&
      document.referrer &&
      !document.referrer.includes(`/event/`)
    ) {
      router.back();
    } else {
      router.push("/");
    }
  };

  // Handle Form Submission with Zod Validation
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const cleanedDigitsPhone = phone.replace(/\D/g, "");

    // 1. Zod Form Validation
    const parseResult = eventRegistrationSchema.safeParse({
      fullName: trimmedName,
      email: trimmedEmail,
      phone: cleanedDigitsPhone,
      experience,
      consent,
    });

    if (!parseResult.success) {
      const fieldErrors: Record<string, string> = {};
      parseResult.error.issues.forEach((err) => {
        const fieldName = String(err.path[0]);
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    if (eventError || !eventData || loadingEvent) {
      setErrors({ form: eventError || "Registration is not available for this event." });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const fullPhone = `${countryCode}${cleanedDigitsPhone}`;
      const payload = {
        fullName: trimmedName,
        email: trimmedEmail,
        phone: fullPhone,
        collegeName: eventData?.venue || "TechLearns Campus",
        degreeStream: "Technical & Engineering Cohort",
        graduationYear: "2026",
        attendanceMode: "OFFLINE",
        technicalInterest: eventData?.title || "Autonomous Agentic AI & Full Stack",
        experienceLevel: experience.includes("0 - 1")
          ? "BEGINNER"
          : experience.includes("1 - 2")
          ? "BASIC"
          : experience.includes("2 - 4")
          ? "INTERMEDIATE"
          : "ADVANCED",
        experience: experience,
        registrationSource: (regSource && regSource !== "website" && regSource !== "web" ? regSource : detectRegistrationSource()) || "website",
        source: (regSource && regSource !== "website" && regSource !== "web" ? regSource : detectRegistrationSource()) || "website",
        utm_source: getUtmParameters().utm_source,
        utm_medium: getUtmParameters().utm_medium,
        utm_campaign: getUtmParameters().utm_campaign,
        utm_content: getUtmParameters().utm_content,
        utm_term: getUtmParameters().utm_term,
        utm_id: getUtmParameters().utm_id,
        fbclid: getUtmParameters().fbclid,
        gclid: getUtmParameters().gclid,
      };

      const res = await fetch(`${API_BASE}/events/${encodeURIComponent(eventCode)}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Registration failed. Please try again.");
      }

      const resData = await res.json();
      setSubmissionPass({
        candidateName: trimmedName,
        email: trimmedEmail,
        phone: fullPhone,
        eventTitle: eventData?.title || "Building Autonomous Agentic AI Systems with Python",
        eventCode: eventCode,
        seatId: resData.passId || resData.registration?.certificateId || resData.certificate?.certificateId || `TL-PASS-${eventCode}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        registeredAt: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      });
      setIsSubmitted(true);
    } catch (err: unknown) {
      setErrors({ form: err instanceof Error ? err.message : "Network error. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayTitle =
    eventData?.title ||
    (eventCode.toUpperCase().includes("BENGALURU")
      ? "Building Autonomous Agentic AI Systems with Python"
      : eventCode.toUpperCase().includes("SVIET")
      ? "Full Stack Engineering & Autonomous Systems"
      : `Masterclass & Corporate Training Session (${eventCode})`);

  const displayPlace = eventData?.venue || (eventCode.toUpperCase().includes("BENGALURU") ? "Bengaluru Tech Hub" : "TechLearns Campus / Virtual Live");
  const displayCategory = eventData?.category || "Masterclass";

  return (
    <>
      {/* Full-Screen Registration Page (Laptop & Mobile) */}
      <div
        className="appform-premodal-fullscreen"
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100dvh",
          minHeight: "100dvh",
          backgroundColor: "#FFFFFF",
          zIndex: 9999999,
          display: "flex",
          alignItems: "stretch",
          justifyContent: "stretch",
          padding: 0,
          margin: 0,
          overflowY: "auto",
          overflowX: "hidden",
          fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <style>{`
          .appform-pre-modal-card {
            width: 100%;
            max-width: 100vw;
            min-height: 100dvh;
            background-color: #FFFFFF;
            border-radius: 0;
            box-shadow: none;
            overflow: visible;
            display: grid;
            grid-template-columns: 1fr 1fr;
            border: none;
            position: relative;
            animation: appFormFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }

          .appform-pre-modal-left {
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            padding: 48px 56px !important;
            min-height: 100dvh !important;
            box-sizing: border-box !important;
          }

          .appform-pre-modal-right {
            display: flex !important;
            flex-direction: column !important;
            justify-content: center !important;
            padding: 48px 56px !important;
            min-height: 100dvh !important;
            box-sizing: border-box !important;
          }

          @keyframes appFormFadeIn {
            from {
              opacity: 0;
              transform: translateY(8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .appform-pre-modal-card.is-submitted-card {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            max-width: 100vw !important;
            width: 100% !important;
            grid-template-columns: 1fr !important;
            min-height: 100dvh !important;
            max-height: none !important;
            overflow-y: auto !important;
            padding: 32px 20px !important;
            box-sizing: border-box !important;
          }

          @media (max-width: 820px) {
            .appform-pre-modal-card {
              grid-template-columns: 1fr !important;
              min-height: 100dvh !important;
              max-height: none !important;
              overflow-y: auto !important;
              border-radius: 0 !important;
              width: 100% !important;
            }
            .appform-pre-modal-left {
              border-right: none !important;
              border-bottom: 1px solid #F1F5F9 !important;
              padding: 32px 20px 24px !important;
              min-height: auto !important;
            }
            .appform-pre-modal-right {
              padding: 28px 20px 40px !important;
              min-height: auto !important;
            }
          }

          @media (max-width: 540px) {
            .appform-pre-modal-card {
              margin: 0 !important;
              width: 100% !important;
              border-radius: 0 !important;
            }
          }

          .appform-input-bottom:focus {
            border-bottom-color: #5B2D90 !important;
          }
          .appform-input-bottom:focus-within {
            border-bottom-color: #5B2D90 !important;
          }
        `}</style>

        <div
          className={`appform-pre-modal-card ${isSubmitted ? "is-submitted-card" : ""}`}
          style={
            loadingEvent || eventError || isSubmitted
              ? {
                  maxWidth: "100vw",
                  minHeight: "100dvh",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  boxSizing: "border-box",
                }
              : undefined
          }
        >
          {/* Top-Right Close Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close registration form"
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              width: "32px",
              height: "32px",
              borderRadius: "50%",
              border: "1px solid #E2E8F0",
              backgroundColor: "#FFFFFF",
              color: "#64748B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              zIndex: 10,
              boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#F1F5F9";
              e.currentTarget.style.color = "#0B1F3A";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#FFFFFF";
              e.currentTarget.style.color = "#64748B";
            }}
          >
            <X size={16} />
          </button>

          {loadingEvent ? (
            <div
              style={{
                padding: "80px 40px",
                textAlign: "center",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gridColumn: "1 / -1",
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "inline-block", width: "36px", height: "36px", border: "3px solid #E2E8F0", borderTopColor: "#5B2D90", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              <p style={{ marginTop: "16px", fontSize: "14px", color: "#64748B", fontWeight: 600 }}>Loading event details...</p>
            </div>
          ) : eventError ? (
            <div
              style={{
                padding: "60px 36px",
                textAlign: "center",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gridColumn: "1 / -1",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  backgroundColor: "#FEF2F2",
                  color: "#EF4444",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                  boxShadow: "0 4px 12px rgba(239, 68, 68, 0.12)",
                }}
              >
                <AlertCircle size={30} />
              </div>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#0F172A",
                  margin: "0 0 10px",
                  letterSpacing: "-0.01em",
                }}
              >
                Event Unavailable
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#64748B",
                  maxWidth: "380px",
                  margin: "0 auto 26px",
                  lineHeight: "1.6",
                }}
              >
                {eventError}
              </p>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  padding: "11px 26px",
                  backgroundColor: "#5B2D90",
                  color: "#FFFFFF",
                  borderRadius: "10px",
                  border: "none",
                  fontWeight: 700,
                  fontSize: "13.5px",
                  cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(91, 45, 144, 0.25)",
                  transition: "all 0.15s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#4A2277";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#5B2D90";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Back to Home
              </button>
            </div>
          ) : !isSubmitted ? (
            <>
              {/* Left Column: Clean & Professionally Attractive Event Overview */}
              <div
                className="appform-pre-modal-left"
                style={{
                  padding: "34px 30px",
                  backgroundColor: "#F8FAFC",
                  borderRight: "1px solid #EEF2F6",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  {/* Official TechLearns Real Logo */}
                  <div style={{ marginBottom: "18px" }}>
                    <img
                      src="/techlearns%20logo.png"
                      alt="TechLearns"
                      style={{
                        height: "32px",
                        width: "auto",
                        objectFit: "contain",
                        display: "block",
                      }}
                    />
                  </div>

                  {/* Badges with Icons */}
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px", flexWrap: "wrap" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        backgroundColor: "#EDE9FE",
                        color: "#5B2D90",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Zap size={11} />
                      <span>{displayCategory}</span>
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        backgroundColor: "#FFFFFF",
                        color: "#475569",
                        border: "1px solid #E2E8F0",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        fontFamily: "monospace",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Tag size={11} color="#5B2D90" />
                      <span>Code: {eventCode}</span>
                    </span>
                  </div>

                  {/* Event Title */}
                  <h3
                    style={{
                      fontSize: "19px",
                      fontWeight: 800,
                      color: "#0F172A",
                      lineHeight: "1.35",
                      margin: "0 0 12px 0",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {displayTitle}
                  </h3>

                  {/* Venue & Schedule Info Card */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      marginBottom: "20px",
                      padding: "10px 12px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "8px",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#334155" }}>
                      <MapPin size={13} color="#5B2D90" style={{ flexShrink: 0 }} />
                      <span><strong style={{ color: "#0F172A" }}>{displayPlace}</strong> • In-person &amp; Virtual Live</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", color: "#64748B" }}>
                      <Calendar size={13} color="#5B2D90" style={{ flexShrink: 0 }} />
                      <span>Session 2026 Cohort • Direct Seat Pass</span>
                    </div>
                  </div>

                  {/* Eligibility & Session Highlights with Modern Icons */}
                  <div style={{ marginBottom: "18px" }}>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "#64748B",
                        marginBottom: "12px",
                      }}
                    >
                      Eligibility &amp; Session Highlights
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
                      {/* Highlight 1: Target Audience */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                        <div
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "7px",
                            backgroundColor: "#EDE9FE",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: "1px",
                          }}
                        >
                          <Users size={14} color="#5B2D90" />
                        </div>
                        <span style={{ fontSize: "12px", color: "#334155", lineHeight: "1.45" }}>
                          Open to freshers, college students &amp; working professionals (all experience levels).
                        </span>
                      </div>

                      {/* Highlight 2: Degrees */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                        <div
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "7px",
                            backgroundColor: "#EDE9FE",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: "1px",
                          }}
                        >
                          <GraduationCap size={14} color="#5B2D90" />
                        </div>
                        <span style={{ fontSize: "12px", color: "#334155", lineHeight: "1.45" }}>
                          Graduates or students pursuing any degree / diploma (any stream or background).
                        </span>
                      </div>

                      {/* Highlight 3: Hands-on Projects */}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                        <div
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "7px",
                            backgroundColor: "#EDE9FE",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: "1px",
                          }}
                        >
                          <Code2 size={14} color="#5B2D90" />
                        </div>
                        <span style={{ fontSize: "12px", color: "#334155", lineHeight: "1.45" }}>
                          Passion to learn &amp; build hands-on projects (comprehensive zero-to-hero curriculum).
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modern Certificate Assurance Box */}
                <div
                  style={{
                    padding: "11px 14px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #DDD6FE",
                    borderRadius: "9px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    boxShadow: "0 1px 3px rgba(91, 45, 144, 0.05)",
                    marginTop: "14px",
                  }}
                >
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "7px",
                      backgroundColor: "#EDE9FE",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Award size={16} color="#5B2D90" />
                  </div>
                  <div>
                    <div style={{ fontSize: "10.5px", fontWeight: 700, color: "#5B2D90", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      Verified Certificate
                    </div>
                    <div style={{ fontSize: "11.5px", color: "#334155", fontWeight: 600, lineHeight: "1.35" }}>
                      Official TechLearns CEL™️ Certificate issued after session attendance!
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Registration Form (ONLY Name, Email, Phone, Experience) */}
              <div
                className="appform-pre-modal-right"
                style={{
                  padding: "36px 36px 32px 32px",
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ marginBottom: "22px" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#0B1F3A", margin: "0 0 4px 0" }}>
                    Please Enter Your Details
                  </h3>
                  <p style={{ fontSize: "12px", color: "#64748B", margin: 0 }}>
                    Fast 1-click registration for {eventCode}
                  </p>
                </div>

                {errors.form && (
                  <div
                    style={{
                      padding: "8px 12px",
                      backgroundColor: "#FEF2F2",
                      border: "1px solid #FCA5A5",
                      borderRadius: "6px",
                      color: "#DC2626",
                      fontSize: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    {errors.form}
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
                  {/* 1. Name Input */}
                  <div style={{ marginBottom: "18px" }}>
                    <input
                      type="text"
                      placeholder="Name*"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      style={{
                        width: "100%",
                        border: "none",
                        borderBottom: errors.name ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                        backgroundColor: "transparent",
                        padding: "9px 0",
                        fontSize: "14px",
                        color: "#0B1F3A",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#5B2D90")}
                      onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors.name ? "#EF4444" : "#CBD5E1")}
                    />
                    {errors.name && (
                      <span style={{ fontSize: "11px", color: "#EF4444", marginTop: "3px", display: "block", fontWeight: "500" }}>
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* 2. Email Input */}
                  <div style={{ marginBottom: "18px" }}>
                    <input
                      type="email"
                      placeholder="Email*"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      style={{
                        width: "100%",
                        border: "none",
                        borderBottom: errors.email ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                        backgroundColor: "transparent",
                        padding: "9px 0",
                        fontSize: "14px",
                        color: "#0B1F3A",
                        outline: "none",
                        transition: "border-color 0.2s ease",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#5B2D90")}
                      onBlur={(e) => (e.currentTarget.style.borderBottomColor = errors.email ? "#EF4444" : "#CBD5E1")}
                    />
                    {errors.email && (
                      <span
                        style={{
                          fontSize: "11px",
                          color: "#EF4444",
                          marginTop: "3px",
                          display: "block",
                          fontWeight: "500",
                        }}
                      >
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* 3. Phone Number with Country Code Dropdown (AppForm.tsx Style) */}
                  <div style={{ marginBottom: "18px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        borderBottom: errors.phone ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                        paddingBottom: "3px",
                        transition: "border-color 0.2s ease",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "3px", paddingRight: "8px", position: "relative" }}>
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          style={{
                            border: "none",
                            backgroundColor: "transparent",
                            fontSize: "13.5px",
                            fontWeight: "600",
                            color: "#0B1F3A",
                            outline: "none",
                            cursor: "pointer",
                            appearance: "none",
                            paddingRight: "16px",
                          }}
                        >
                          {COUNTRY_CODES.map((c, i) => (
                            <option key={i} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={12} color="#5B2D90" style={{ position: "absolute", right: "2px", pointerEvents: "none" }} />
                      </div>
                      <input
                        type="tel"
                        placeholder="Phone Number*"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                          setPhone(val);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                        }}
                        onFocus={(e) => {
                          if (!errors.phone && e.currentTarget.parentElement)
                            e.currentTarget.parentElement.style.borderBottomColor = "#5B2D90";
                        }}
                        onBlur={(e) => {
                          if (!errors.phone && e.currentTarget.parentElement)
                            e.currentTarget.parentElement.style.borderBottomColor = "#CBD5E1";
                        }}
                        style={{
                          flex: 1,
                          border: "none",
                          backgroundColor: "transparent",
                          padding: "6px 0",
                          fontSize: "14px",
                          color: "#0B1F3A",
                          outline: "none",
                        }}
                      />
                    </div>
                    {errors.phone && (
                      <span style={{ fontSize: "11px", color: "#EF4444", marginTop: "3px", display: "block", fontWeight: "500" }}>
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* 4. Total Work Experience (in years)* Dropdown (Exact AppForm.tsx Dropbox) */}
                  <div style={{ marginBottom: "20px", position: "relative" }}>
                    <div
                      style={{
                        borderBottom: errors.experience ? "1.5px solid #EF4444" : "1px solid #CBD5E1",
                        paddingBottom: "3px",
                        position: "relative",
                        transition: "border-color 0.2s ease",
                      }}
                    >
                      <select
                        value={experience}
                        onChange={(e) => {
                          setExperience(e.target.value);
                          if (errors.experience) setErrors((prev) => ({ ...prev, experience: "" }));
                        }}
                        style={{
                          width: "100%",
                          border: "none",
                          backgroundColor: "transparent",
                          padding: "8px 24px 8px 0",
                          fontSize: "13.5px",
                          color: experience ? "#0B1F3A" : "#64748B",
                          fontWeight: experience ? "600" : "400",
                          outline: "none",
                          appearance: "none",
                          cursor: "pointer",
                        }}
                      >
                        <option value="" disabled>
                          Total Work Experience (in years)*
                        </option>
                        {EXPERIENCE_OPTIONS.map((exp, i) => (
                          <option key={i} value={exp}>
                            {exp}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={14}
                        color="#5B2D90"
                        style={{ position: "absolute", right: "2px", top: "11px", pointerEvents: "none" }}
                      />
                    </div>
                    {errors.experience && (
                      <span style={{ fontSize: "11px", color: "#EF4444", marginTop: "3px", display: "block", fontWeight: "500" }}>
                        {errors.experience}
                      </span>
                    )}
                  </div>

                  {/* Consent Checkbox */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "22px" }}>
                    <input
                      type="checkbox"
                      id="event-reg-consent"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: "" }));
                      }}
                      style={{
                        width: "16px",
                        height: "16px",
                        marginTop: "2px",
                        accentColor: "#5B2D90",
                        cursor: "pointer",
                      }}
                    />
                    <label
                      htmlFor="event-reg-consent"
                      style={{ fontSize: "11px", color: "#64748B", lineHeight: "1.45", cursor: "pointer" }}
                    >
                      By submitting this form, you consent to our{" "}
                      <Link href="/terms-of-service" target="_blank" style={{ color: "#5B2D90", fontWeight: "600", textDecoration: "underline" }}>
                        Terms and Conditions
                      </Link>{" "}
                      &amp;{" "}
                      <Link href="/privacy-policy" target="_blank" style={{ color: "#5B2D90", fontWeight: "600", textDecoration: "underline" }}>
                        Privacy Policy
                      </Link>.
                    </label>
                  </div>
                  {errors.consent && (
                    <span style={{ fontSize: "11px", color: "#EF4444", marginBottom: "10px", display: "block" }}>
                      {errors.consent}
                    </span>
                  )}

                  {/* Submit Button: "Register for cut ₹499 FREE" */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: "100%",
                      padding: "13px 20px",
                      background: isSubmitting ? "#CBD5E1" : "linear-gradient(135deg, #7A42BE 0%, #5B2D90 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      fontSize: "14.5px",
                      fontWeight: 700,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      boxShadow: isSubmitting ? "none" : "0 4px 14px rgba(91, 45, 144, 0.35)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {isSubmitting ? (
                      <span>Reserving Free Seat...</span>
                    ) : (
                      <>
                        <span>Register for</span>
                        <span
                          style={{
                            textDecoration: "line-through",
                            opacity: 0.8,
                            fontWeight: 500,
                            margin: "0 3px",
                            fontSize: "14px",
                          }}
                        >
                          ₹499
                        </span>
                        <span
                          style={{
                            color: "#FDE047",
                            fontWeight: 800,
                            letterSpacing: "0.02em",
                          }}
                        >
                          FREE
                        </span>
                        <ArrowRight size={16} style={{ marginLeft: "4px" }} />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </>
          ) : (
            /* Confirmation Pass Screen inside the Floating Modal - 100% Responsive for All Devices */
            <div
              style={{
                gridColumn: "1 / -1",
                padding: "clamp(24px, 5vw, 40px) clamp(16px, 4.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                backgroundColor: "#FFFFFF",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              {/* Checkmark Icon with Soft Ring */}
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  backgroundColor: "#ECFDF5",
                  border: "2px solid #A7F3D0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "14px",
                  boxShadow: "0 4px 14px rgba(5, 150, 105, 0.15)",
                }}
              >
                <CheckCircle2 size={30} color="#059669" />
              </div>

              {/* 100% Free Seat Reserved Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "11px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "#047857",
                  backgroundColor: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  marginBottom: "12px",
                  boxShadow: "0 1px 2px rgba(4, 120, 87, 0.08)",
                }}
              >
                <Sparkles size={12} color="#059669" />
                <span>100% Free Seat Reserved</span>
              </div>

              {/* Seat Pass Reserved for Kaushal kumar! */}
              <h3
                style={{
                  fontSize: "clamp(18px, 4.2vw, 23px)",
                  fontWeight: 800,
                  color: "#0B1F3A",
                  margin: "0 0 8px 0",
                  lineHeight: 1.35,
                  letterSpacing: "-0.015em",
                  wordBreak: "break-word",
                  maxWidth: "520px",
                }}
              >
                Seat Pass Reserved for {submissionPass?.candidateName || fullName}!
              </h3>

              {/* Description Paragraph */}
              <p
                style={{
                  fontSize: "clamp(12.5px, 2.8vw, 13.5px)",
                  color: "#64748B",
                  maxWidth: "500px",
                  margin: "0 0 22px 0",
                  lineHeight: 1.55,
                }}
              >
                You have been successfully registered for{" "}
                <strong style={{ color: "#0F172A", fontWeight: 700 }}>
                  {submissionPass?.eventTitle || displayTitle}
                </strong>{" "}
                ({submissionPass?.eventCode || eventCode}). Your live attendance pass has been logged into the event roster.
              </p>

              {/* Pass Card Component - Fully responsive on 320px to large screens */}
              <div
                style={{
                  width: "100%",
                  maxWidth: "500px",
                  backgroundColor: "#FAFAFD",
                  border: "1.5px solid #EDE9FE",
                  borderRadius: "14px",
                  padding: "clamp(16px, 4vw, 20px)",
                  marginBottom: "20px",
                  textAlign: "left",
                  boxShadow: "0 4px 16px rgba(91, 45, 144, 0.05)",
                  boxSizing: "border-box",
                }}
              >
                {/* Header: Candidate Name & Pass ID */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "12px",
                    borderBottom: "1px solid #E2E8F0",
                    paddingBottom: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <div style={{ flex: "1 1 140px", minWidth: "130px" }}>
                    <div
                      style={{
                        fontSize: "10.5px",
                        color: "#64748B",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        marginBottom: "3px",
                      }}
                    >
                      Candidate Name
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(14px, 3.2vw, 16px)",
                        fontWeight: 800,
                        color: "#0B1F3A",
                        wordBreak: "break-word",
                      }}
                    >
                      {submissionPass?.candidateName || fullName}
                    </div>
                  </div>

                  <div style={{ flex: "1 1 180px", minWidth: "160px" }}>
                    <div
                      style={{
                        fontSize: "10.5px",
                        color: "#64748B",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        marginBottom: "3px",
                      }}
                    >
                      Pass ID
                    </div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        backgroundColor: "#EDE9FE",
                        padding: "4px 8px",
                        borderRadius: "6px",
                        border: "1px solid #DDD6FE",
                        maxWidth: "100%",
                        boxSizing: "border-box",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "clamp(11.5px, 2.7vw, 12.5px)",
                          fontFamily: "monospace",
                          fontWeight: 800,
                          color: "#5B2D90",
                          wordBreak: "break-all",
                        }}
                      >
                        {submissionPass?.seatId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPassId}
                        title="Copy Pass ID"
                        style={{
                          border: "none",
                          background: "#FFFFFF",
                          borderRadius: "4px",
                          padding: "3px 6px",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "3px",
                          color: isPassCopied ? "#059669" : "#5B2D90",
                          fontSize: "10.5px",
                          fontWeight: 700,
                          boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
                          flexShrink: 0,
                        }}
                      >
                        {isPassCopied ? <Check size={11} strokeWidth={3} /> : <Copy size={11} />}
                        <span>{isPassCopied ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Details Grid: Event Code, Access, Email, Phone */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "10px 16px",
                    fontSize: "12.5px",
                    lineHeight: "1.45",
                  }}
                >
                  <div style={{ wordBreak: "break-word" }}>
                    <span style={{ color: "#64748B" }}>Event Code: </span>
                    <strong style={{ color: "#0B1F3A", fontFamily: "monospace" }}>
                      {submissionPass?.eventCode || eventCode}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: "#64748B" }}>Access: </span>
                    <strong style={{ color: "#059669", fontWeight: 800 }}>
                      100% Free Pass
                    </strong>
                  </div>
                  <div style={{ wordBreak: "break-all", overflowWrap: "anywhere" }}>
                    <span style={{ color: "#64748B" }}>Email: </span>
                    <strong style={{ color: "#0B1F3A", fontWeight: 600 }}>
                      {submissionPass?.email || email}
                    </strong>
                  </div>
                  <div style={{ wordBreak: "break-word" }}>
                    <span style={{ color: "#64748B" }}>Phone: </span>
                    <strong style={{ color: "#0B1F3A", fontWeight: 600, fontFamily: "monospace" }}>
                      {submissionPass?.phone || phone}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Copy Full Details & Close */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                  width: "100%",
                  maxWidth: "500px",
                }}
              >
                <button
                  type="button"
                  onClick={handleCopyFullPass}
                  style={{
                    flex: "1 1 180px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    backgroundColor: "#EDE9FE",
                    color: "#5B2D90",
                    border: "1px solid #DDD6FE",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {isPassCopied ? <Check size={14} color="#059669" /> : <Copy size={14} />}
                  <span>{isPassCopied ? "Pass Details Copied! ✓" : "Copy Seat Pass Details"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    flex: "1 1 140px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    backgroundColor: "#5B2D90",
                    color: "#FFFFFF",
                    border: "none",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(91, 45, 144, 0.25)",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#4A2277";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#5B2D90";
                  }}
                >
                  <span>Done / Close</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
