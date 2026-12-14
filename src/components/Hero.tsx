"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Building2, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { WHATSAPP_LINK_BASE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionReveal";

interface HeroProps {
  onOpenBrochureModal: () => void;
}

export function Hero({ onOpenBrochureModal }: HeroProps) {
  const whatsappHref = `${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(
    "Hello Aurelia Estates Dubai, I would like exclusive pre-launch brochures and floor plans for Palm Jumeirah, Downtown, and Dubai Marina residences."
  )}`;

  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20 overflow-hidden bg-alabaster"
    >
      {/* Subtle architectural background grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(197, 160, 89, 0.08) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typography & Conversion Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-champagne" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
                DIFC Private Real Estate Desk
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-serif text-[2.45rem] sm:text-[3.3rem] lg:text-[3.55rem] xl:text-[3.9rem] font-medium leading-[1.06] tracking-[-0.015em] text-espresso"
            >
              ACQUIRE DUBAI’S MOST COVETED WATERFRONT RESIDENCES.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-6 text-[15px] sm:text-[17px] leading-[1.75] text-espresso-muted max-w-xl font-normal"
            >
              Exclusive pre-launch access to Palm Jumeirah, Downtown, and Dubai
              Marina developments. 0% Tax. High Capital Appreciation. Golden Visa
              Eligible.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onOpenBrochureModal}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-espresso text-alabaster text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] border border-espresso hover:bg-champagne hover:text-espresso hover:border-champagne transition-all duration-300 shadow-editorial-sm"
              >
                <span>Request Off-Plan Brochure &amp; Floor Plans</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-emeraldLuxury/30 bg-emeraldLuxury/[0.06] text-emeraldLuxury hover:bg-emeraldLuxury hover:text-white hover:border-emeraldLuxury text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.14em] transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>

            {/* Subtle Key Metrics Micro-Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EDITORIAL_EASE }}
              className="mt-9 pt-7 border-t border-linen grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <p className="font-serif text-2xl sm:text-[28px] font-medium text-espresso tabular-nums">
                  0%
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-espresso-soft mt-0.5">
                  Tax &amp; Commission
                </p>
              </div>
              <div className="border-l border-linen pl-4">
                <p className="font-serif text-2xl sm:text-[28px] font-medium text-espresso tabular-nums">
                  6–10%
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-espresso-soft mt-0.5">
                  Net Annual Yield
                </p>
              </div>
              <div className="border-l border-linen pl-4">
                <p className="font-serif text-2xl sm:text-[28px] font-medium text-espresso tabular-nums">
                  10 Yr
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-espresso-soft mt-0.5">
                  UAE Golden Visa
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Architectural Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 xl:col-span-6 relative"
          >
            <div className="relative bg-white p-2.5 sm:p-3.5 border border-linen shadow-editorial">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[5/4] overflow-hidden bg-sand">
                <img
                  src="/images/hero-residence.jpg"
                  alt="Palm Jumeirah waterfront modern architectural penthouse terrace overlooking the Arabian Gulf at golden hour"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                />
                {/* Soft bottom gradient for architectural caption legibility */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-espresso/70 via-espresso/20 to-transparent" />

                {/* Top Floating Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-alabaster/92 backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso border border-linen/80">
                    <Sparkles className="w-3 h-3 text-champagne" />
                    Private Release • 2026/27
                  </span>
                  <span className="hidden sm:inline-flex items-center px-3 py-1.5 bg-espresso/80 backdrop-blur-md text-[10px] font-medium uppercase tracking-[0.18em] text-champagne-light border border-champagne/30">
                    Direct Developer Allocation
                  </span>
                </div>

                {/* Bottom Architectural Caption */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-alabaster">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-champagne-light">
                      Palm Jumeirah • Waterfront Collection
                    </p>
                    <p className="font-serif text-xl sm:text-2xl font-medium tracking-wide mt-0.5">
                      Signature Penthouse Terrace
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-alabaster/75">
                      Handover
                    </p>
                    <p className="text-xs sm:text-sm font-medium tracking-wider tabular-nums">
                      Q4 2027
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Champagne Corner Accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 w-24 h-24 border-r border-b border-champagne/50 pointer-events-none"
            />
          </motion.div>
        </div>

        {/* Editorial Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
          className="mt-12 lg:mt-16 bg-white border border-linen px-5 sm:px-8 py-4 sm:py-5 shadow-editorial-sm"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-center">
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-espresso">
              <ShieldCheck className="w-4 h-4 text-champagne shrink-0" />
              <span>RERA Certified Brokerage</span>
            </div>

            <span
              aria-hidden="true"
              className="hidden md:inline-block text-champagne text-sm"
            >
              •
            </span>

            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-espresso">
              <Building2 className="w-4 h-4 text-champagne shrink-0" />
              <span>AED 2.4B+ Sales Volume</span>
            </div>

            <span
              aria-hidden="true"
              className="hidden md:inline-block text-champagne text-sm"
            >
              •
            </span>

            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium tracking-[0.06em] text-espresso">
              <Sparkles className="w-4 h-4 text-champagne shrink-0" />
              <span>Direct Developer Pricing (0% Commission)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
