"use client";

import { createContext, useContext, useState } from "react";
import { ConsultationModal } from "@/components/ui/ConsultationModal";

interface ConsultationModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ConsultationModalContext = createContext<
  ConsultationModalContextType | undefined
>(undefined);

export function ConsultationModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <ConsultationModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <ConsultationModal isOpen={isOpen} onClose={closeModal} />
    </ConsultationModalContext.Provider>
  );
}

export function useConsultationModal() {
  const context = useContext(ConsultationModalContext);
  
  // Provide default noop functions during SSR or when context is not available
  if (context === undefined) {
    return {
      isOpen: false,
      openModal: () => {},
      closeModal: () => {},
    };
  }
  
  return context;
}
