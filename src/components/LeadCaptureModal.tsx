"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  CheckCircle2,
  FileText,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  COUNTRY_CODES,
  INVESTMENT_BUDGETS,
  WHATSAPP_LINK_BASE,
} from "@/data/portfolio";
import { AureliaCrest, WhatsAppIcon } from "./BrandIcons";
import { EDITORIAL_EASE } from "./MotionReveal";

export interface LeadModalContext {
  title: string;
  subtitle: string;
  submitLabel?: string;
  contextPill?: string;
  defaultBudget?: string;
}

interface LeadCaptureModalProps {
  isOpen: boolean;
  context: LeadModalContext;
  onClose: () => void;
}

export function LeadCaptureModal({
  isOpen,
  context,
  onClose,
}: LeadCaptureModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0].code);
  const [whatsapp, setWhatsapp] = useState("");
  const [budget, setBudget] = useState(
    context.defaultBudget || INVESTMENT_BUDGETS[1]
  );
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFullName("");
      setEmail("");
      setCountryCode(COUNTRY_CODES[0].code);
      setWhatsapp("");
      setBudget(context.defaultBudget || INVESTMENT_BUDGETS[1]);
      setSubmitted(false);
      setError(null);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, context.title, context.defaultBudget]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address for brochure delivery.");
      return;
    }
    const cleanPhone = whatsapp.replace(/\D/g, "");
    if (cleanPhone.length < 6) {
      setError("Please enter a valid WhatsApp number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso/65 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[calc(100vh-2rem)] bg-alabaster border border-champagne/40 shadow-editorial overflow-y-auto my-auto"
          >
            {/* Top Espresso Header Strip */}
            <div className="bg-espresso text-alabaster px-6 sm:px-7 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <AureliaCrest className="w-5 h-5 text-champagne" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-champagne-light">
                    Aurelia Private Desk • DIFC
                  </span>
                </div>
                <h2
                  id="lead-modal-title"
                  className="font-serif text-2xl sm:text-[28px] leading-tight font-medium text-alabaster"
                >
                  {context.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-[13px] text-alabaster/70 leading-relaxed">
                  {context.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 border border-white/15 text-alabaster/80 hover:text-champagne-light hover:border-champagne/50 flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-7">
              {context.contextPill && (
                <div className="mb-4 px-3.5 py-2 bg-white border border-champagne/40 flex items-center gap-2 text-xs text-espresso">
                  <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  <span className="font-medium">{context.contextPill}</span>
                </div>
              )}

              {submitted ? (
                <div
                  data-testid="modal-confirmation"
                  className="py-4 text-center space-y-4"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-emeraldLuxury/10 border border-emeraldLuxury/30 text-emeraldLuxury flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-espresso">
                    Your Off-Plan Dossier Is Prepared
                  </h3>
                  <p className="text-sm text-espresso-muted leading-relaxed">
                    Thank you,{" "}
                    <strong className="text-espresso">{fullName}</strong>. Our
                    DIFC advisor has queued the official floor plans and direct
                    developer pricing for{" "}
                    <strong className="text-espresso">{email}</strong> and{" "}
                    <strong className="text-espresso tabular-nums">
                      {countryCode} {whatsapp}
                    </strong>
                    .
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={`${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(
                        `Hello Aurelia Estates, I just requested: ${context.title}${
                          context.contextPill ? ` (${context.contextPill})` : ""
                        }.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-emeraldLuxury text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-emeraldLuxury-light transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Receive Instantly on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-3 border border-linen bg-white text-xs font-medium uppercase tracking-[0.14em] text-espresso hover:border-champagne transition-colors"
                    >
                      Return to Portfolio
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                  aria-label="Brochure and Private Viewing Request Form"
                >
                  <div>
                    <label
                      htmlFor="modal-full-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Victoria Kensington"
                      className="w-full px-3.5 py-3 bg-white border border-linen text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-champagne"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-1.5"
                    >
                      Private Email Address *
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="victoria@familyoffice.com"
                      className="w-full px-3.5 py-3 bg-white border border-linen text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-champagne"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-whatsapp"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-1.5"
                    >
                      WhatsApp Number *
                    </label>
                    <div className="grid grid-cols-12 gap-2">
                      <select
                        aria-label="Modal Country Code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="col-span-5 px-2.5 py-3 bg-white border border-linen text-xs sm:text-sm text-espresso focus:outline-none focus:border-champagne"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.iso} {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        id="modal-whatsapp"
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="50 987 6543"
                        className="col-span-7 px-3.5 py-3 bg-white border border-linen text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-champagne tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-budget"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-1.5"
                    >
                      Target Allocation Budget
                    </label>
                    <select
                      id="modal-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3.5 py-3 bg-white border border-linen text-sm text-espresso focus:outline-none focus:border-champagne"
                    >
                      {INVESTMENT_BUDGETS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 bg-espresso text-alabaster text-xs font-semibold uppercase tracking-[0.16em] hover:bg-champagne hover:text-espresso transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>
                      {context.submitLabel || "Unlock Brochure & Floor Plans"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-espresso-soft pt-1">
                    <Lock className="w-3 h-3 text-champagne" />
                    <span>
                      0% Brokerage Fee • Direct Tier-1 Developer Inventory
                    </span>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
