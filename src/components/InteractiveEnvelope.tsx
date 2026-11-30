"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, Heart } from "lucide-react";
import { AnimatedTeddyBear } from "./AnimatedTeddyBear";
import { BirthdayLetter } from "./BirthdayLetter";

interface InteractiveEnvelopeProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  openButtonLabel: string;
  closeButtonLabel: string;
  lines: string[];
}

export function InteractiveEnvelope({
  isOpen,
  onOpen,
  onClose,
  openButtonLabel,
  closeButtonLabel,
  lines,
}: InteractiveEnvelopeProps) {
  return (
    <div className="flex w-full flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -16 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:gap-8"
          >
            {/* Cream Envelope with Pink Heart Wax Seal */}
            <motion.button
              type="button"
              onClick={onOpen}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              aria-label={openButtonLabel}
              className="group relative flex h-56 w-80 cursor-pointer flex-col items-center justify-end overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-b from-[#FFFDF7] to-[#F7EFE1] p-6 shadow-[0_24px_55px_-16px_rgba(255,107,157,0.38)] focus-visible:outline-2 focus-visible:outline-[#FF6B9D] sm:h-64 sm:w-96"
            >
              {/* Envelope Top Flap */}
              <div
                className="absolute top-0 right-0 left-0 h-32 border-b-2 border-[#EADBC8] bg-[#FAF1E4] transition-transform duration-300 group-hover:-translate-y-1"
                style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
                aria-hidden="true"
              />

              {/* Pink Heart Wax Seal */}
              <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#FFE4EE] bg-gradient-to-br from-[#FF6B9D] to-[#D6336C] text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Heart className="h-7 w-7 fill-white" />
              </div>

              <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-6 py-2.5 text-sm font-bold text-white shadow-md">
                <MailOpen className="h-4 w-4" />
                {openButtonLabel}
              </span>
            </motion.button>

            {/* Cute Teddy Sitting Beside the Envelope */}
            <div className="hidden sm:block">
              <AnimatedTeddyBear size="sm" showHat />
            </div>
          </motion.div>
        ) : (
          <BirthdayLetter
            key="letter-open"
            lines={lines}
            closeLabel={closeButtonLabel}
            onClose={onClose}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
