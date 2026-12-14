"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  AED_PER_USD,
  GOLDEN_VISA_THRESHOLD_AED,
  PAYMENT_PLANS,
  formatAed,
  formatAedCompact,
  formatUsd,
} from "@/data/portfolio";
import { EDITORIAL_EASE, Reveal } from "./MotionReveal";

export interface RoiSimulationSnapshot {
  propertyValue: number;
  rentalYield: number;
  paymentPlanLabel: string;
  annualIncomeAed: number;
  goldenVisaEligible: boolean;
}

interface RoiCalculatorProps {
  propertyValue: number;
  onPropertyValueChange: (val: number) => void;
  rentalYield: number;
  onRentalYieldChange: (val: number) => void;
  selectedPropertyName?: string | null;
  onRequestCustomSchedule: (snapshot: RoiSimulationSnapshot) => void;
}

const MIN_VALUE = 1_000_000;
const MAX_VALUE = 20_000_000;
const MIN_YIELD = 6;
const MAX_YIELD = 10;

const QUICK_VALUE_PRESETS = [
  { label: "AED 1.5M", value: 1_500_000 },
  { label: "AED 2M", value: 2_000_000 },
  { label: "AED 4.8M", value: 4_800_000 },
  { label: "AED 6.2M", value: 6_200_000 },
  { label: "AED 9.5M", value: 9_500_000 },
  { label: "AED 20M", value: 20_000_000 },
];

export function RoiCalculator({
  propertyValue,
  onPropertyValueChange,
  rentalYield,
  onRentalYieldChange,
  selectedPropertyName,
  onRequestCustomSchedule,
}: RoiCalculatorProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(
    PAYMENT_PLANS[0].id
  );

  const activePlan = useMemo(
    () =>
      PAYMENT_PLANS.find((plan) => plan.id === selectedPlanId) ??
      PAYMENT_PLANS[0],
    [selectedPlanId]
  );

  const metrics = useMemo(() => {
    const annualAed = (propertyValue * rentalYield) / 100;
    const monthlyAed = annualAed / 12;
    const fiveYearAed = annualAed * 5;
    const goldenVisaEligible = propertyValue >= GOLDEN_VISA_THRESHOLD_AED;
    const visaShortfallAed = Math.max(
      0,
      GOLDEN_VISA_THRESHOLD_AED - propertyValue
    );

    const bookingAed = (propertyValue * activePlan.bookingPct) / 100;
    const constructionAed = (propertyValue * activePlan.constructionPct) / 100;
    const handoverAed = (propertyValue * activePlan.handoverPct) / 100;

    return {
      annualAed,
      monthlyAed,
      fiveYearAed,
      goldenVisaEligible,
      visaShortfallAed,
      bookingAed,
      constructionAed,
      handoverAed,
    };
  }, [propertyValue, rentalYield, activePlan]);

  const valueSliderPct =
    ((propertyValue - MIN_VALUE) / (MAX_VALUE - MIN_VALUE)) * 100;
  const yieldSliderPct =
    ((rentalYield - MIN_YIELD) / (MAX_YIELD - MIN_YIELD)) * 100;

  return (
    <section
      id="roi-calculator"
      className="py-20 sm:py-24 lg:py-28 bg-sand/60 border-y border-linen scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-champagne" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-dark">
                Private Wealth Modeling
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.12] text-espresso">
              Dubai Property ROI &amp; Payment Plan Calculator
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-espresso-muted max-w-md">
            Model your tax-free annual rental returns in AED &amp; USD, inspect
            off-plan construction tranches, and verify real-time 10-year UAE
            Golden Visa eligibility.
          </p>
        </Reveal>

        {/* Interactive Calculator Panel */}
        <Reveal delay={0.08}>
          <div className="bg-white border border-linen shadow-editorial grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            {/* Left Controls Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-linen flex flex-col justify-between gap-8">
              <div className="space-y-8">
                {/* Active Development Indicator if triggered from a card */}
                {selectedPropertyName && (
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-alabaster border border-champagne/40 text-xs text-espresso">
                    <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                    <span>
                      Modeling:{" "}
                      <strong className="font-semibold">
                        {selectedPropertyName}
                      </strong>
                    </span>
                  </div>
                )}

                {/* Control 1: Property Value */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <label
                      htmlFor="property-value-slider"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso-muted"
                    >
                      Property Value (AED)
                    </label>
                    <div className="text-right">
                      <span
                        data-testid="property-value-display"
                        className="font-serif text-3xl sm:text-[34px] font-medium text-espresso tabular-nums"
                      >
                        {formatAedCompact(propertyValue)}
                      </span>
                      <span className="block text-xs text-espresso-soft tabular-nums">
                        {formatAed(propertyValue)} • {formatUsd(propertyValue)}
                      </span>
                    </div>
                  </div>

                  <div className="relative pt-2 pb-1">
                    <input
                      id="property-value-slider"
                      type="range"
                      min={MIN_VALUE}
                      max={MAX_VALUE}
                      step={100_000}
                      value={propertyValue}
                      onChange={(e) =>
                        onPropertyValueChange(Number(e.target.value))
                      }
                      aria-label="Property Value in AED"
                      className="aurelia-slider"
                      style={{
                        background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${valueSliderPct}%, #E8E1D5 ${valueSliderPct}%, #E8E1D5 100%)`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-espresso-soft tabular-nums">
                    <span>AED 1M</span>
                    <span className="text-champagne-dark font-medium">
                      AED 2M (Visa Min)
                    </span>
                    <span>AED 10M</span>
                    <span>AED 20M</span>
                  </div>

                  {/* Quick Portfolio Presets */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {QUICK_VALUE_PRESETS.map((preset) => {
                      const isActive = propertyValue === preset.value;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => onPropertyValueChange(preset.value)}
                          className={`px-3 py-1.5 text-[11.5px] font-medium tabular-nums border transition-all duration-200 ${
                            isActive
                              ? "bg-espresso text-alabaster border-espresso"
                              : "bg-alabaster text-espresso-muted border-linen hover:border-champagne hover:text-espresso"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Control 2: Expected Rental Yield */}
                <div className="pt-6 border-t border-linen">
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <label
                      htmlFor="rental-yield-slider"
                      className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso-muted"
                    >
                      Expected Net Rental Yield
                    </label>
                    <div className="text-right">
                      <span
                        data-testid="rental-yield-display"
                        className="font-serif text-3xl sm:text-[34px] font-medium text-espresso tabular-nums"
                      >
                        {rentalYield.toFixed(1)}%
                      </span>
                      <span className="block text-xs text-espresso-soft">
                        Prime Waterfront Avg: 7.5% – 9.0%
                      </span>
                    </div>
                  </div>

                  <div className="relative pt-2 pb-1">
                    <input
                      id="rental-yield-slider"
                      type="range"
                      min={MIN_YIELD}
                      max={MAX_YIELD}
                      step={0.5}
                      value={rentalYield}
                      onChange={(e) =>
                        onRentalYieldChange(Number(e.target.value))
                      }
                      aria-label="Expected Rental Yield Percentage"
                      className="aurelia-slider"
                      style={{
                        background: `linear-gradient(to right, #C5A059 0%, #C5A059 ${yieldSliderPct}%, #E8E1D5 ${yieldSliderPct}%, #E8E1D5 100%)`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-espresso-soft tabular-nums">
                    <span>6.0%</span>
                    <span>7.0%</span>
                    <span>8.0%</span>
                    <span>9.0%</span>
                    <span>10.0%</span>
                  </div>
                </div>

                {/* Control 3: Off-Plan Payment Plan */}
                <div className="pt-6 border-t border-linen">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-espresso-muted">
                      Developer Payment Structure
                    </span>
                    <span className="text-[11px] text-espresso-soft">
                      0% Interest • Escrow Protected
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {PAYMENT_PLANS.map((plan) => {
                      const active = plan.id === activePlan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlanId(plan.id)}
                          className={`p-3 text-left border transition-all duration-200 ${
                            active
                              ? "border-champagne bg-alabaster shadow-editorial-sm"
                              : "border-linen bg-white hover:border-champagne/50"
                          }`}
                        >
                          <p className="font-serif text-xl font-medium text-espresso tabular-nums">
                            {plan.label}
                          </p>
                          <p className="text-[10.5px] text-espresso-soft mt-0.5 truncate">
                            {plan.badge}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Pegged FX Footnote */}
              <p className="text-[11px] leading-relaxed text-espresso-soft pt-4 border-t border-linen/70">
                USD figures calculated at the UAE Central Bank pegged rate (1
                USD = {AED_PER_USD} AED). Dubai levies 0% annual property tax,
                0% rental income tax, and 0% capital gains tax.
              </p>
            </div>

            {/* Right Live Dossier Output Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-alabaster/70 flex flex-col justify-between gap-7">
              <div className="space-y-6">
                {/* Dynamic Golden Visa Eligibility Status Badge */}
                <AnimatePresence mode="wait">
                  {metrics.goldenVisaEligible ? (
                    <motion.div
                      key="visa-eligible"
                      data-testid="golden-visa-badge"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="p-4 sm:p-5 bg-emeraldLuxury/[0.07] border border-emeraldLuxury/30 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-full bg-emeraldLuxury text-alabaster flex items-center justify-center shrink-0 mt-0.5">
                        <Award className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emeraldLuxury">
                            <CheckCircle2 className="w-3 h-3" />
                            Residency Verified
                          </span>
                        </div>
                        <p className="mt-1 font-serif text-xl sm:text-[22px] font-medium text-espresso leading-snug">
                          Eligible for 10-Year UAE Golden Visa
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                          Meets the Dubai Land Department AED 2,000,000 minimum
                          threshold for 10-year renewable family residency.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="visa-ineligible"
                      data-testid="golden-visa-badge"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="p-4 sm:p-5 bg-white border border-champagne/60 flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-full bg-champagne/15 text-champagne-dark flex items-center justify-center shrink-0 mt-0.5">
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                          Below AED 2M Threshold
                        </span>
                        <p className="mt-1 font-serif text-xl sm:text-[22px] font-medium text-espresso leading-snug">
                          Not Yet Eligible for 10-Year UAE Golden Visa
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                          Add{" "}
                          <strong className="font-semibold text-espresso tabular-nums">
                            {formatAed(metrics.visaShortfallAed)}
                          </strong>{" "}
                          to reach AED 2M and unlock 10-Year UAE Golden Visa
                          residency.
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            onPropertyValueChange(GOLDEN_VISA_THRESHOLD_AED)
                          }
                          className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-dark hover:text-espresso underline underline-offset-4 transition-colors"
                        >
                          Adjust to AED 2.0M Minimum →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Primary Output: Annual Tax-Free Rental Income */}
                <div className="bg-espresso text-alabaster p-6 sm:p-7 border border-espresso">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
                      Annual Tax-Free Rental Income
                    </span>
                    <TrendingUp className="w-4 h-4 text-champagne" />
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-end">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-alabaster/60">
                        UAE Dirhams (AED)
                      </p>
                      <p
                        data-testid="annual-income-aed"
                        className="mt-1 font-serif text-3xl sm:text-[38px] leading-none font-medium text-alabaster tabular-nums"
                      >
                        {formatAed(metrics.annualAed)}
                      </p>
                    </div>
                    <div className="sm:border-l sm:border-champagne/25 sm:pl-6">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-alabaster/60">
                        US Dollars (USD)
                      </p>
                      <p
                        data-testid="annual-income-usd"
                        className="mt-1 font-serif text-3xl sm:text-[38px] leading-none font-medium text-champagne-light tabular-nums"
                      >
                        {formatUsd(metrics.annualAed)}
                      </p>
                    </div>
                  </div>

                  {/* Secondary Yield Sub-Metrics */}
                  <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-alabaster/60">
                        Monthly Tax-Free Income
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-alabaster tabular-nums">
                        {formatAed(metrics.monthlyAed)}
                      </p>
                      <p className="text-[11px] text-alabaster/60 tabular-nums">
                        {formatUsd(metrics.monthlyAed)} / mo
                      </p>
                    </div>
                    <div className="border-l border-white/10 pl-4">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-alabaster/60">
                        5-Year Cumulative Yield
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-medium text-champagne-light tabular-nums">
                        {formatAed(metrics.fiveYearAed)}
                      </p>
                      <p className="text-[11px] text-alabaster/60 tabular-nums">
                        {formatUsd(metrics.fiveYearAed)} (0% Tax)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Payment Plan Tranche Breakdown */}
                <div className="bg-white border border-linen p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso">
                      {activePlan.label} Off-Plan Payment Schedule
                    </span>
                    <span className="text-[11px] text-espresso-soft tabular-nums">
                      Total: {formatAedCompact(propertyValue)}
                    </span>
                  </div>

                  {/* Proportional Progress Visual Bar */}
                  <div className="h-2 w-full flex overflow-hidden bg-sand mb-5">
                    <div
                      style={{ width: `${activePlan.bookingPct}%` }}
                      className="bg-espresso transition-all duration-500"
                    />
                    <div
                      style={{ width: `${activePlan.constructionPct}%` }}
                      className="bg-champagne transition-all duration-500"
                    />
                    <div
                      style={{ width: `${activePlan.handoverPct}%` }}
                      className="bg-linen transition-all duration-500"
                    />
                  </div>

                  <div className="space-y-3 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 bg-espresso shrink-0" />
                        <span className="text-espresso-muted">
                          On Booking ({activePlan.bookingPct}%)
                        </span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-semibold text-espresso">
                          {formatAed(metrics.bookingAed)}
                        </span>
                        <span className="hidden sm:inline text-espresso-soft ml-2 text-xs">
                          ({formatUsd(metrics.bookingAed)})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 bg-champagne shrink-0" />
                        <span className="text-espresso-muted">
                          During Construction ({activePlan.constructionPct}%)
                        </span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-semibold text-espresso">
                          {formatAed(metrics.constructionAed)}
                        </span>
                        <span className="hidden sm:inline text-espresso-soft ml-2 text-xs">
                          ({formatUsd(metrics.constructionAed)})
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 bg-linen border border-espresso-soft/30 shrink-0" />
                        <span className="text-espresso-muted">
                          {activePlan.handoverCaption} ({activePlan.handoverPct}
                          %)
                        </span>
                      </div>
                      <div className="text-right tabular-nums">
                        <span className="font-semibold text-espresso">
                          {formatAed(metrics.handoverAed)}
                        </span>
                        <span className="hidden sm:inline text-espresso-soft ml-2 text-xs">
                          ({formatUsd(metrics.handoverAed)})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action CTA */}
              <button
                type="button"
                onClick={() =>
                  onRequestCustomSchedule({
                    propertyValue,
                    rentalYield,
                    paymentPlanLabel: activePlan.label,
                    annualIncomeAed: metrics.annualAed,
                    goldenVisaEligible: metrics.goldenVisaEligible,
                  })
                }
                className="w-full py-4 px-6 bg-espresso text-alabaster text-xs font-medium uppercase tracking-[0.16em] hover:bg-champagne hover:text-espresso transition-colors duration-300 flex items-center justify-center gap-2.5"
              >
                <span>Receive Custom Payment Schedule &amp; ROI Dossier</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
