"use client";

import React, { useState } from "react";
import {
  Development,
  formatAedCompact,
  getBudgetTierForValue,
} from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { FeaturedDevelopments } from "./FeaturedDevelopments";
import { GoldenVisaSpotlight } from "./GoldenVisaSpotlight";
import { RoiCalculator, RoiSimulationSnapshot } from "./RoiCalculator";
import { PrivateAdvisory } from "./PrivateAdvisory";
import { FooterConsultation } from "./FooterConsultation";
import { LeadCaptureModal, LeadModalContext } from "./LeadCaptureModal";

const DEFAULT_MODAL_CONTEXT: LeadModalContext = {
  title: "Request Off-Plan Brochure & Floor Plans",
  subtitle:
    "Receive private pre-launch inventory, architectural floor plans, and direct 60/40 developer price sheets.",
};

export function AureliaExperience() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<LeadModalContext>(
    DEFAULT_MODAL_CONTEXT
  );

  // Shared calculator state so development cards can populate the ROI modeler seamlessly
  const [propertyValue, setPropertyValue] = useState<number>(4_800_000);
  const [rentalYield, setRentalYield] = useState<number>(8.0);
  const [modeledPropertyName, setModeledPropertyName] = useState<string | null>(
    "The Cove at Palm Jumeirah"
  );

  const openBrochureModal = () => {
    setModalContext({
      title: "Request Off-Plan Brochure & Floor Plans",
      subtitle:
        "Exclusive pre-launch dossier covering Palm Jumeirah, Downtown Dubai, and Dubai Marina waterfront allocations.",
      submitLabel: "Unlock Brochure & Floor Plans",
      contextPill: "Direct Developer Pricing • 0% Brokerage Commission",
      defaultBudget: getBudgetTierForValue(propertyValue),
    });
    setModalOpen(true);
  };

  const openViewingModal = () => {
    setModalContext({
      title: "Book a Private Viewing",
      subtitle:
        "Arrange an in-person developer gallery tour in Dubai or a confidential DIFC / virtual briefing with a Senior Partner.",
      submitLabel: "Confirm Private Viewing Request",
      contextPill: "DIFC Gate Village Desk • By Appointment Only",
      defaultBudget: getBudgetTierForValue(propertyValue),
    });
    setModalOpen(true);
  };

  const openVisaModal = () => {
    setModalContext({
      title: "10-Year UAE Golden Visa Eligibility Briefing",
      subtitle:
        "Receive qualifying AED 2M+ off-plan residences and our end-to-end Dubai Land Department residency roadmap.",
      submitLabel: "Request Golden Visa Roadmap",
      contextPill: "AED 2M+ Property Residency • Family Sponsorship Included",
      defaultBudget: getBudgetTierForValue(Math.max(propertyValue, 2_000_000)),
    });
    setModalOpen(true);
  };

  const handleRequestDossier = (dev: Development) => {
    setModalContext({
      title: `Request Dossier — ${dev.name}`,
      subtitle:
        "Unlock high-resolution architectural floor plans, remaining stack availability, and official 60/40 developer payment schedule.",
      submitLabel: "Unlock Residence Brochure & Floor Plans",
      contextPill: `${dev.startingPriceLabel} • Handover ${dev.handover} • ${dev.paymentPlan} Plan`,
      defaultBudget: getBudgetTierForValue(dev.startingPriceAed),
    });
    setModalOpen(true);
  };

  const handleSimulateRoi = (dev: Development) => {
    setPropertyValue(dev.startingPriceAed);
    setRentalYield(Math.round(dev.estimatedYield * 2) / 2);
    setModeledPropertyName(dev.name);
    const calcEl = document.getElementById("roi-calculator");
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleRequestCustomSchedule = (snapshot: RoiSimulationSnapshot) => {
    setModalContext({
      title: "Receive Custom Payment Schedule & ROI Dossier",
      subtitle:
        "Our DIFC advisory desk will match qualifying pre-launch residences to your modeled allocation and yield target.",
      submitLabel: "Receive Custom Payment Schedule",
      contextPill: `${formatAedCompact(snapshot.propertyValue)} • ${snapshot.rentalYield.toFixed(
        1
      )}% Yield • ${snapshot.paymentPlanLabel} Plan${
        snapshot.goldenVisaEligible ? " • Golden Visa Eligible" : ""
      }`,
      defaultBudget: getBudgetTierForValue(snapshot.propertyValue),
    });
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-alabaster text-espresso flex flex-col">
      <Navbar onOpenViewingModal={openViewingModal} />

      <main className="flex-1">
        <Hero onOpenBrochureModal={openBrochureModal} />

        <FeaturedDevelopments
          onRequestDossier={handleRequestDossier}
          onSimulateRoi={handleSimulateRoi}
        />

        <GoldenVisaSpotlight onOpenVisaModal={openVisaModal} />

        <RoiCalculator
          propertyValue={propertyValue}
          onPropertyValueChange={(val) => {
            setPropertyValue(val);
            setModeledPropertyName(null);
          }}
          rentalYield={rentalYield}
          onRentalYieldChange={setRentalYield}
          selectedPropertyName={modeledPropertyName}
          onRequestCustomSchedule={handleRequestCustomSchedule}
        />

        <PrivateAdvisory />
      </main>

      <FooterConsultation />

      <LeadCaptureModal
        isOpen={modalOpen}
        context={modalContext}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
