import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { contactContent } from '../../content';
import { ContactForm } from '../sections/ContactForm';

export interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ContactModal({ open, onClose }: ContactModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }
      const focusable = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        dialog.focus();
      }
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="presentation"
        >
          {/* Frosted glass backdrop */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-charcoal-deep/70 backdrop-blur-md"
          />

          {/* Glassmorphism modal container */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/20 bg-[#151815]/80 text-offwhite shadow-[0_24px_90px_rgba(0,0,0,0.65),0_0_60px_rgba(163,230,53,0.12)] backdrop-blur-2xl focus:outline-none"
          >
            {/* Subtle top glass specular highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-3xl bg-gradient-to-b from-white/[0.08] via-lime/[0.03] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-12 h-48 w-48 rounded-full bg-lime/15 blur-3xl"
            />

            <div className="relative p-6 sm:p-8">
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{contactContent.eyebrow}</span>
                  </div>
                  <h2
                    id={titleId}
                    className="mt-3 font-display text-2xl font-bold tracking-tight text-offwhite sm:text-3xl"
                  >
                    {contactContent.title}
                  </h2>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-muted sm:text-sm">
                    {contactContent.subheadline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inquiry popup"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-offwhite backdrop-blur-md transition-colors hover:border-lime/60 hover:bg-white/10 hover:text-lime cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ContactForm idPrefix="modal-contact" compact />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ContactModal;
