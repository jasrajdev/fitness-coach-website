"use client";

import { useEffect, useRef, useState } from "react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fitnessGoal, setFitnessGoal] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Handle ESC key close
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Handle outside click close
  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === modalRef.current) {
      onClose();
    }
  }

  // Validate form
  function validateForm() {
    const newErrors: { name?: string; email?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = "Valid email is required";
    }

    return newErrors;
  }

  // Handle form submission
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Simulate submission delay
    setTimeout(() => {
      // Could add API call here
    }, 300);
  }

  // Reset form when modal opens
  function resetForm() {
    setName("");
    setEmail("");
    setFitnessGoal("");
    setSubmitted(false);
    setErrors({});
  }

  // Handle modal close
  function handleClose() {
    resetForm();
    onClose();
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        ref={modalRef}
        onClick={handleBackdropClick}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-200"
        aria-hidden
      />

      {/* Modal */}
      <div
        ref={contentRef}
        className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-md transform rounded-2xl border border-white/[0.08] bg-[#14161a] shadow-[0_20px_60px_rgba(0,0,0,0.5)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-foreground transition-[background-color,border-color] duration-200 hover:border-white/15 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a]"
          aria-label="Close modal"
          type="button"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {!submitted ? (
            <>
              {/* Header */}
              <div className="mb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Premium Consultation
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Let's discuss your goals and find the perfect program for your transformation.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Name
                    <span className="text-[#C7FF3D]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-sm text-foreground placeholder-muted/60 transition-[border-color,background-color] duration-200 focus-visible:border-[#C7FF3D]/50 focus-visible:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D]/20"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email
                    <span className="text-[#C7FF3D]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-sm text-foreground placeholder-muted/60 transition-[border-color,background-color] duration-200 focus-visible:border-[#C7FF3D]/50 focus-visible:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D]/20"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Fitness Goal Textarea */}
                <div className="space-y-2">
                  <label
                    htmlFor="goal"
                    className="block text-sm font-medium text-foreground"
                  >
                    Fitness Goal
                    <span className="text-muted text-xs ml-1">(optional)</span>
                  </label>
                  <textarea
                    id="goal"
                    value={fitnessGoal}
                    onChange={(e) => setFitnessGoal(e.target.value)}
                    placeholder="Tell us about your fitness goals..."
                    rows={3}
                    className="w-full rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-sm text-foreground placeholder-muted/60 transition-[border-color,background-color] duration-200 resize-none focus-visible:border-[#C7FF3D]/50 focus-visible:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D]/20"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="mt-6 w-full inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a] bg-[#C7FF3D] text-[#0B0B0D] shadow-[0_0_0_1px_rgba(199,255,61,0.12)] hover:shadow-[0_0_16px_rgba(199,255,61,0.2)] hover:brightness-[1.02] hover:-translate-y-0.5 active:brightness-[0.97]"
                >
                  Request Consultation
                </button>
              </form>
            </>
          ) : (
            /* Success State */
            <div className="flex flex-col items-center text-center py-8">
              {/* Success Icon */}
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#C7FF3D]/10">
                <svg
                  className="h-8 w-8 text-[#C7FF3D]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                Request Received
              </h3>
              <p className="mt-2 text-sm text-muted">
                Consultation request received. We'll contact you shortly.
              </p>

              <button
                onClick={handleClose}
                className="mt-6 inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a] border border-white/15 bg-transparent text-white hover:bg-white/[0.06] hover:border-white/24 active:bg-white/[0.1]"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
