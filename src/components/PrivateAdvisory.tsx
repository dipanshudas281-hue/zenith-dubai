"use client";

import React from "react";
import { KeyRound, ShieldCheck, Building2 } from "lucide-react";
import { ADVISORY_STEPS } from "@/data/portfolio";
import { Reveal } from "./MotionReveal";

const STEP_ICONS = [KeyRound, ShieldCheck, Building2];

export function PrivateAdvisory() {
  return (
    <section
      id="advisory"
      className="py-20 sm:py-24 lg:py-28 bg-alabaster scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-linen">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-champagne" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
                3-Step Private Advisory
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.12] text-espresso">
              Why Invest With Aurelia
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-espresso-muted max-w-md">
            Structured like a DIFC family office desk rather than a volume
            brokerage—accompanying global investors from pre-launch reservation
            through residency and yield stewardship.
          </p>
        </Reveal>

        {/* 3-Step Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {ADVISORY_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? KeyRound;
            return (
              <Reveal key={step.number} delay={idx * 0.05} className="h-full">
                <div className="h-full bg-white border border-linen p-7 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:border-champagne/70 hover:shadow-editorial-sm">
                  <div>
                    {/* Step Number + Architectural Icon */}
                    <div className="flex items-start justify-between gap-4 pb-6 border-b border-linen">
                      <span className="font-serif text-5xl sm:text-[54px] leading-none font-normal text-champagne/90 tabular-nums">
                        {step.number}
                      </span>
                      <div className="w-11 h-11 bg-alabaster border border-linen flex items-center justify-center text-espresso">
                        <Icon className="w-5 h-5 text-champagne-dark" />
                      </div>
                    </div>

                    <p className="mt-6 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-champagne-dark">
                      {step.eyebrow}
                    </p>
                    <h3 className="mt-2 font-serif text-[26px] leading-[1.2] font-medium text-espresso">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-[14px] leading-[1.78] text-espresso-muted">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-linen/80">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-espresso-soft">
                      {step.hallmark}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
