"use client";

import { useConsultationModal } from "@/components/ui/ConsultationModalProvider";

interface ConsultationCTAButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function ConsultationCTAButton({
  children,
  className,
}: ConsultationCTAButtonProps) {
  const { openModal } = useConsultationModal();

  return (
    <button
      onClick={openModal}
      className={`inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-tight no-underline transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:transition-none bg-[#C7FF3D] text-[#0B0B0D] shadow-[0_0_0_1px_rgba(199,255,61,0.12)] hover:shadow-[0_0_16px_rgba(199,255,61,0.2)] hover:brightness-[1.02] hover:-translate-y-0.5 active:brightness-[0.97] ${className}`}
    >
      {children}
    </button>
  );
}
