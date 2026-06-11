"use client";

import { useState } from "react";
import BookingForm from "./BookingForm";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface BookingModalButtonProps {
  children: React.ReactNode;
  className?: string;
  defaultService?: string;
}

export default function BookingModalButton({ children, className = "", defaultService = "" }: BookingModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={className}>
        {children}
      </button>

      <AnimatePresence>
        {isOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[var(--brand-dark)]/52 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white/68"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="glass-button-light absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full text-[var(--brand-dark)] transition hover:bg-white/70 sm:right-6 sm:top-6"
                aria-label="Close booking modal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="p-2 sm:p-5">
                <BookingForm defaultService={defaultService} />
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
