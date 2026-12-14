"use client";

import React from "react";
import {
  ArrowUpRight,
  Calendar,
  Calculator,
  CheckCircle2,
  MapPin,
  Percent,
} from "lucide-react";
import {
  Development,
  FEATURED_DEVELOPMENTS,
  formatUsd,
} from "@/data/portfolio";
import { Reveal } from "./MotionReveal";

interface FeaturedDevelopmentsProps {
  onRequestDossier: (development: Development) => void;
  onSimulateRoi: (development: Development) => void;
}

export function FeaturedDevelopments({
  onRequestDossier,
  onSimulateRoi,
}: FeaturedDevelopmentsProps) {
  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 lg:py-28 bg-alabaster scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-linen">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-champagne" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
                Curated Off-Plan Portfolio
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.12] text-espresso">
              Featured Off-Plan Developments
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-espresso-muted max-w-md">
            Hand-selected waterfront and skyline trophy residences secured at
            private pre-launch allocations with flexible 60/40 developer payment
            schedules.
          </p>
        </Reveal>

        {/* 3-Column Luxury Property Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {FEATURED_DEVELOPMENTS.map((dev, index) => (
            <Reveal key={dev.id} delay={index * 0.06} className="h-full">
              <article className="group h-full bg-white border border-linen flex flex-col justify-between transition-all duration-500 hover:border-champagne/70 hover:shadow-editorial">
                <div className="flex flex-col flex-1">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <img
                      src={dev.image}
                      alt={dev.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/55 to-transparent" />

                    {/* Top Tags */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 bg-alabaster/95 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-[0.18em] text-espresso border border-linen">
                        {dev.allocationLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-espresso/85 backdrop-blur-sm text-[10px] font-medium uppercase tracking-[0.14em] text-champagne-light">
                        <CheckCircle2 className="w-3 h-3 text-champagne" />
                        Golden Visa
                      </span>
                    </div>

                    {/* District Caption */}
                    <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 text-alabaster text-xs tracking-wide">
                      <MapPin className="w-3.5 h-3.5 text-champagne-light shrink-0" />
                      <span>{dev.district}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-espresso-soft">
                      {dev.typology}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[26px] leading-[1.2] font-medium text-espresso group-hover:text-champagne-dark transition-colors">
                      {dev.name}
                    </h3>

                    {/* Starting Price */}
                    <div className="mt-4 pb-5 border-b border-linen flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-lg sm:text-xl font-semibold text-espresso tabular-nums">
                          {dev.startingPriceLabel}
                        </p>
                        <p className="text-xs text-espresso-soft tabular-nums mt-0.5">
                          Approx. {formatUsd(dev.startingPriceAed)} • 0%
                          Commission
                        </p>
                      </div>
                      <span className="text-[11px] font-medium text-emeraldLuxury bg-emeraldLuxury/[0.07] px-2.5 py-1 border border-emeraldLuxury/20 tabular-nums shrink-0 whitespace-nowrap">
                        Est. {dev.estimatedYield.toFixed(1)}% Yield
                      </span>
                    </div>

                    {/* Signature Detail */}
                    <p className="mt-4 text-[13.5px] leading-relaxed text-espresso-muted">
                      {dev.signatureFeature}
                    </p>
                  </div>
                </div>

                {/* Bottom-Aligned Specs & Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-0 mt-auto flex flex-col gap-3">
                  {/* Handover & Payment Plan Specs */}
                  <div className="grid grid-cols-2 gap-3 bg-alabaster border border-linen/80 p-3.5 mb-1">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-espresso-soft">
                        <Calendar className="w-3 h-3 text-champagne" />
                        Handover
                      </span>
                      <p className="mt-1 text-sm font-semibold text-espresso tabular-nums">
                        {dev.handover}
                      </p>
                    </div>
                    <div className="border-l border-linen pl-3">
                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-espresso-soft">
                        <Percent className="w-3 h-3 text-champagne" />
                        Payment Plan
                      </span>
                      <p className="mt-1 text-sm font-semibold text-espresso tabular-nums">
                        {dev.paymentPlan}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestDossier(dev)}
                    className="w-full py-3.5 px-3 bg-espresso text-alabaster text-[11px] font-medium uppercase tracking-[0.11em] hover:bg-champagne hover:text-espresso transition-colors duration-300 flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Request Brochure &amp; Floor Plans</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSimulateRoi(dev)}
                    className="w-full py-2.5 px-4 border border-linen text-espresso-muted hover:text-espresso hover:border-champagne text-[11.5px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <Calculator className="w-3.5 h-3.5 text-champagne" />
                    <span>Model ROI &amp; 60/40 Plan</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
