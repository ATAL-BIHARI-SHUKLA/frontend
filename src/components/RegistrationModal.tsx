"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { SECTION_28_FORM } from "@/data/webinarContent";
import RegistrationForm from "./RegistrationForm";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({
  isOpen,
  onClose,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-reg-title"
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#071324]/85 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative h-dvh w-full overflow-y-auto bg-[#F8F7FC] px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] shadow-2xl sm:h-auto sm:max-h-[90dvh] sm:max-w-[480px] sm:rounded-[22px] sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration form"
          className="absolute right-3 top-[calc(0.75rem+env(safe-area-inset-top))] flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-[#0B1F3A] sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5 pr-12">
          <span className="inline-block rounded-full bg-[#5B2D90]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#5B2D90]">
            {SECTION_28_FORM.tag}
          </span>
          <h3
            id="modal-reg-title"
            className="mt-2 text-lg font-extrabold tracking-tight text-[#0B1F3A]"
          >
            {SECTION_28_FORM.title}
          </h3>
        </div>

        <RegistrationForm idPrefix="modal-reg" />
      </div>
    </div>
  );
}
