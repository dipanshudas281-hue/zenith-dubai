"use client";

import React from "react";
import { ShieldCheck, Globe2, Landmark, Users, ArrowRight } from "lucide-react";
import { Reveal } from "./MotionReveal";

interface GoldenVisaSpotlightProps {
  onOpenVisaModal: () => void;
}

const GOLDEN_VISA_PILLARS = [
  {
    icon: Landmark,
    metric: "AED 2M+",
    title: "Qualifying Property Threshold",
    detail:
      "Single or combined off-plan acquisitions from AED 2,000,000 registered with Dubai Land Department (Oqood).",
  },
  {
    icon: ShieldCheck,
    metric: "0% Tax",
    title: "Tax-Free Rental & Capital Gains",
    detail:
      "Retain 100% of annual rental income and long-term appreciation with zero personal income or property capital gains tax.",
  },
  {
    icon: Users,
    metric: "10 Years",
    title: "Renewable Family Residency",
    detail:
      "Includes spouse, children of any age, and domestic staff sponsorship with no minimum UAE stay requirement.",
  },
  {
    icon: Globe2,
    metric: "100%",
    title: "Freehold & DIFC Concierge",
    detail:
      "Full foreign freehold ownership paired with Aurelia’s white-glove DLD filing, VIP medical, and Emirates ID handling.",
  },
];

export function GoldenVisaSpotlight({
  onOpenVisaModal,
}: GoldenVisaSpotlightProps) {
  return (
    <section
      id="golden-visa"
      className="py-20 sm:py-24 bg-espresso text-alabaster scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle champagne radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-champagne/[0.08] blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Pitch */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-champagne" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-light">
                UAE Sovereign Residency
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-alabaster">
              10-Year UAE Golden Visa Through Off-Plan Real Estate
            </h2>

            <p className="mt-5 text-[15px] leading-[1.8] text-alabaster/75">
              Every residence in Aurelia’s curated waterfront portfolio exceeds
              the AED 2,000,000 Dubai Land Department eligibility threshold. Our
              private DIFC residency desk manages every statutory filing on your
              behalf from reservation to Emirates ID delivery.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenVisaModal}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-champagne text-espresso text-xs font-semibold uppercase tracking-[0.16em] hover:bg-champagne-light transition-colors"
              >
                <span>Check Golden Visa Eligibility</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#roi-calculator"
                className="text-xs uppercase tracking-[0.18em] text-alabaster/80 hover:text-champagne-light border-b border-champagne/40 pb-1 transition-colors"
              >
                Simulate Threshold in Calculator
              </a>
            </div>
          </Reveal>

          {/* Right 2x2 Architectural Privilege Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {GOLDEN_VISA_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="h-full border border-champagne/25 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-champagne/55 hover:bg-white/[0.05]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-3xl text-champagne-light font-medium tabular-nums">
                        {item.metric}
                      </span>
                      <div className="w-9 h-9 border border-champagne/30 flex items-center justify-center text-champagne">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-alabaster">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-alabaster/70">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
