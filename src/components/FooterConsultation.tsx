"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Mail,
  Phone,
  ArrowRight,
  Lock,
} from "lucide-react";
import {
  COUNTRY_CODES,
  INVESTMENT_BUDGETS,
  WHATSAPP_LINK_BASE,
  WHATSAPP_NUMBER_DISPLAY,
} from "@/data/portfolio";
import { AureliaCrest, WhatsAppIcon } from "./BrandIcons";
import { Reveal } from "./MotionReveal";

export function FooterConsultation() {
  const [fullName, setFullName] = useState("");
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0].code);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [budget, setBudget] = useState(INVESTMENT_BUDGETS[1]);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    const cleanPhone = whatsappNumber.replace(/\D/g, "");
    if (cleanPhone.length < 6) {
      setError("Please provide a valid WhatsApp number so our advisor can reach you.");
      return;
    }

    setError(null);
    const refId = `AE-DIFC-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setFullName("");
    setWhatsappNumber("");
    setBudget(INVESTMENT_BUDGETS[1]);
    setSubmittedRef(null);
    setError(null);
  };

  return (
    <footer
      id="consultation"
      className="bg-sand/70 border-t border-linen scroll-mt-20"
    >
      {/* Private Consultation Split Section */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left DIFC Office & RERA Credentials */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-champagne" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
                  Private Consultation
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-espresso">
                Arrange a Confidential DIFC Advisory Briefing
              </h2>
              <p className="mt-4 text-[15px] leading-[1.78] text-espresso-muted">
                Connect directly with a Senior Partner for off-market floor
                plans, developer price sheets, and bespoke Golden Visa
                structuring—in person at Gate Village or via private video
                briefing.
              </p>
            </div>

            {/* DIFC Gate Village Address */}
            <div className="bg-white border border-linen p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso-soft">
                    Dubai Headquarters
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-espresso">
                    DIFC Gate Village, Building 04 — Level 7
                  </p>
                  <p className="text-sm text-espresso-muted mt-0.5">
                    Dubai International Financial Centre, Dubai, United Arab
                    Emirates
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-linen grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-espresso-muted">
                <a
                  href={`${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(
                    "Hello Aurelia Estates Dubai DIFC Desk, I would like to arrange a private consultation."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emeraldLuxury transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-champagne" />
                  <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
                <a
                  href="mailto:advisory@aureliaestates.ae"
                  className="inline-flex items-center gap-2 hover:text-espresso transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-champagne" />
                  <span>advisory@aureliaestates.ae</span>
                </a>
              </div>
            </div>

            {/* RERA ORN Credential Badge */}
            <div className="bg-espresso text-alabaster p-5 sm:p-6 border border-espresso flex items-center gap-4">
              <div className="w-12 h-12 border border-champagne/40 bg-champagne/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-champagne-light" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-champagne-light">
                  Dubai Land Department Verified
                </p>
                <p className="mt-0.5 font-serif text-xl font-medium tracking-wide text-alabaster">
                  RERA ORN #38492
                </p>
                <p className="text-xs text-alabaster/70 mt-0.5">
                  Licensed Off-Plan Real Estate Brokerage • Direct Developer
                  Escrow Partner
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Private Consultation Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white border border-linen p-6 sm:p-9 lg:p-10 shadow-editorial">
              {submittedRef ? (
                <div
                  data-testid="consultation-confirmation"
                  className="py-8 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-emeraldLuxury/10 border border-emeraldLuxury/30 flex items-center justify-center text-emeraldLuxury">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-dark">
                      Private Inquiry Registered • Ref {submittedRef}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-medium text-espresso">
                      Thank You, {fullName}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-espresso-muted max-w-md mx-auto">
                      A Senior Partner at our DIFC Gate Village desk will send
                      your tailored off-plan allocation dossier to{" "}
                      <strong className="text-espresso tabular-nums">
                        {countryCode} {whatsappNumber}
                      </strong>{" "}
                      within 2 hours.
                    </p>
                  </div>
                  <div className="inline-block bg-alabaster border border-linen px-4 py-2.5 text-xs text-espresso-muted">
                    Selected Portfolio Tier:{" "}
                    <strong className="text-espresso">{budget}</strong>
                  </div>
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(
                        `Hello Aurelia Estates, my inquiry reference is ${submittedRef} (${budget}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-emeraldLuxury text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-emeraldLuxury-light transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Message Advisor Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-3 border border-linen text-xs font-medium uppercase tracking-[0.14em] text-espresso-muted hover:text-espresso hover:border-champagne transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                  aria-label="Private Consultation Inquiry Form"
                >
                  <div className="pb-5 border-b border-linen">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-espresso">
                      Private Advisory Inquiry
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13.5px] text-espresso-muted">
                      Receive off-plan unit availability, floor plans, and
                      direct developer pricing confidentially on WhatsApp.
                    </p>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="footer-full-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="footer-full-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alexander Sterling"
                      className="w-full px-4 py-3.5 bg-alabaster border border-linen text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-champagne transition-colors"
                    />
                  </div>

                  {/* WhatsApp Number with Country Code Selector */}
                  <div>
                    <label
                      htmlFor="footer-whatsapp"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-2"
                    >
                      WhatsApp Number *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <select
                        id="footer-country-code"
                        aria-label="WhatsApp Country Code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="sm:col-span-5 px-3.5 py-3.5 bg-alabaster border border-linen text-sm text-espresso focus:outline-none focus:border-champagne transition-colors"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="footer-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="50 123 4567"
                        className="sm:col-span-7 px-4 py-3.5 bg-alabaster border border-linen text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-champagne transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Investment Budget Dropdown */}
                  <div>
                    <label
                      htmlFor="footer-budget"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-muted mb-2"
                    >
                      Investment Budget *
                    </label>
                    <select
                      id="footer-budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3.5 bg-alabaster border border-linen text-sm text-espresso focus:outline-none focus:border-champagne transition-colors"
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
                      className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-espresso text-alabaster text-xs font-semibold uppercase tracking-[0.18em] hover:bg-champagne hover:text-espresso transition-colors duration-300 flex items-center justify-center gap-2.5"
                  >
                    <span>Request Private Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-espresso-soft pt-1">
                    <Lock className="w-3.5 h-3.5 text-champagne" />
                    <span>
                      Strict DIFC client confidentiality. Direct developer
                      allocations only.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Architectural Bottom Legal Bar */}
      <div className="bg-espresso text-alabaster border-t border-champagne/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <AureliaCrest className="w-7 h-7 text-champagne" />
            <div>
              <p className="font-serif text-lg tracking-[0.22em] text-alabaster">
                AURELIA ESTATES DUBAI
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-alabaster/55">
                Gate Village 04, DIFC • RERA ORN #38492
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-alabaster/65">
            <a href="#portfolio" className="hover:text-champagne-light transition-colors">
              Off-Plan Portfolio
            </a>
            <a href="#golden-visa" className="hover:text-champagne-light transition-colors">
              Golden Visa
            </a>
            <a href="#roi-calculator" className="hover:text-champagne-light transition-colors">
              ROI Calculator
            </a>
            <a href="#advisory" className="hover:text-champagne-light transition-colors">
              Private Advisory
            </a>
          </div>

          <p className="text-[11px] text-alabaster/50 text-center md:text-right">
            © 2026 Aurelia Estates Dubai LLC. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
