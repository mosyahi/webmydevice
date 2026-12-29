"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useMyDevice } from "./MyDeviceProvider";

interface ImageLightboxProps {
  open: boolean;
  src: string;
  alt: string;
  onClose: () => void;
}

export function ImageLightbox({ open, src, alt, onClose }: ImageLightboxProps) {
  const { setScrollLocked } = useMyDevice();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    setScrollLocked(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      setScrollLocked(false);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, setScrollLocked]);

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          onWheel={(e) => e.stopPropagation()}
          data-lenis-prevent
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            className="neo-btn fixed top-5 right-5 z-[10000] flex h-10 w-10 items-center justify-center rounded-xl bg-[#faae2b] text-[#18181b]"
            aria-label="Close zoom"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>

          <motion.img
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            src={src}
            alt={alt}
            className="max-h-[90vh] max-w-[94vw] rounded-2xl border-2 border-[#f5efe4] bg-white object-contain shadow-[8px_8px_0_#faae2b]"
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
