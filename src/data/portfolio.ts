export const AED_PER_USD = 3.6725;
export const GOLDEN_VISA_THRESHOLD_AED = 2_000_000;
export const WHATSAPP_NUMBER_DISPLAY = "+971 4 555 0192";
export const WHATSAPP_LINK_BASE = "https://wa.me/97145550192";

export interface Development {
  id: string;
  name: string;
  district: string;
  allocationLabel: string;
  startingPriceAed: number;
  startingPriceLabel: string;
  handover: string;
  paymentPlan: string;
  typology: string;
  signatureFeature: string;
  image: string;
  imageAlt: string;
  estimatedYield: number;
}

export const FEATURED_DEVELOPMENTS: Development[] = [
  {
    id: "the-cove-palm-jumeirah",
    name: "The Cove at Palm Jumeirah",
    district: "Palm Jumeirah Crescent",
    allocationLabel: "Pre-Launch Allocation",
    startingPriceAed: 4_800_000,
    startingPriceLabel: "Starting AED 4.8M",
    handover: "Q4 2027",
    paymentPlan: "60/40",
    typology: "2–4 BR Beachfront Residences",
    signatureFeature: "240m Private White-Sand Beach & Travertine Infinity Deck",
    image: "/images/the-cove-palm.jpg",
    imageAlt:
      "The Cove at Palm Jumeirah cantilevered travertine beachfront residence with private infinity pool at golden hour",
    estimatedYield: 8.2,
  },
  {
    id: "vela-sky-residences-downtown",
    name: "Vela Sky Residences Downtown",
    district: "Downtown Dubai",
    allocationLabel: "Private Sky Collection",
    startingPriceAed: 6_200_000,
    startingPriceLabel: "Starting AED 6.2M",
    handover: "Q4 2027",
    paymentPlan: "60/40",
    typology: "3–5 BR Double-Height Sky Villas",
    signatureFeature: "Cantilevered Terrace Lap Pools & Unobstructed Burj Views",
    image: "/images/vela-sky-downtown.jpg",
    imageAlt:
      "Vela Sky Residences Downtown double-height glass penthouse terrace overlooking the Dubai skyline at dusk",
    estimatedYield: 7.8,
  },
  {
    id: "marina-yacht-club-villas",
    name: "Marina Yacht Club Villas",
    district: "Dubai Marina Basin",
    allocationLabel: "Waterfront Trophy Asset",
    startingPriceAed: 9_500_000,
    startingPriceLabel: "Starting AED 9.5M",
    handover: "Q4 2027",
    paymentPlan: "60/40",
    typology: "4–6 BR Marinafront Villas",
    signatureFeature: "Dedicated Superyacht Berth & Private Elevator Courtyard",
    image: "/images/marina-yacht-villas.jpg",
    imageAlt:
      "Marina Yacht Club Villas limestone waterfront residences moored beside luxury yachts in Dubai Marina",
    estimatedYield: 8.6,
  },
];

export interface PaymentPlanOption {
  id: string;
  label: string;
  badge: string;
  bookingPct: number;
  constructionPct: number;
  handoverPct: number;
  handoverCaption: string;
}

export const PAYMENT_PLANS: PaymentPlanOption[] = [
  {
    id: "60-40",
    label: "60/40",
    badge: "Standard",
    bookingPct: 20,
    constructionPct: 40,
    handoverPct: 40,
    handoverCaption: "On Handover (Q4 2027)",
  },
  {
    id: "70-30",
    label: "70/30",
    badge: "Milestone",
    bookingPct: 20,
    constructionPct: 50,
    handoverPct: 30,
    handoverCaption: "On Handover (Q4 2027)",
  },
  {
    id: "50-50",
    label: "50/50",
    badge: "Balanced",
    bookingPct: 10,
    constructionPct: 40,
    handoverPct: 50,
    handoverCaption: "On Handover (Q4 2027)",
  },
];

export interface AdvisoryStep {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  hallmark: string;
}

export const ADVISORY_STEPS: AdvisoryStep[] = [
  {
    number: "01",
    eyebrow: "First-Access Inventory",
    title: "Pre-Launch Allocation Before Public Release",
    description:
      "Through Tier-1 developer desk allocations in DIFC, clients reserve prime waterfront stacks, high-floor penthouses, and trophy villas at Stage-1 release pricing—with 0% brokerage commission and priority EOI placement before public launch.",
    hallmark: "Direct Developer Pricing • 0% Commission",
  },
  {
    number: "02",
    eyebrow: "Sovereign Residency",
    title: "End-to-End 10-Year Golden Visa Processing",
    description:
      "Our in-house DIFC residency specialists orchestrate every milestone of your 10-year UAE Golden Visa—from Dubai Land Department Oqood verification and VIP medical clearance to Emirates ID issuance for you, your spouse, and dependents.",
    hallmark: "Dedicated DIFC Legal & DLD Concierge",
  },
  {
    number: "03",
    eyebrow: "Institutional Stewardship",
    title: "Full Property Management & Yield Optimization",
    description:
      "Upon Q4 2027 handover, our private asset desk oversees architectural snagging, bespoke turnkey furnishing, and vetted luxury corporate or holiday leasing—protecting capital appreciation while maximizing net tax-free rental yields.",
    hallmark: "Quarterly Portfolio Reporting • Turnkey Care",
  },
];

export interface CountryCode {
  code: string;
  iso: string;
  label: string;
}

export const COUNTRY_CODES: CountryCode[] = [
  { code: "+971", iso: "UAE", label: "UAE (+971)" },
  { code: "+44", iso: "UK", label: "UK (+44)" },
  { code: "+1", iso: "US", label: "USA / CAN (+1)" },
  { code: "+41", iso: "CH", label: "Switzerland (+41)" },
  { code: "+966", iso: "KSA", label: "Saudi Arabia (+966)" },
  { code: "+65", iso: "SG", label: "Singapore (+65)" },
  { code: "+91", iso: "IN", label: "India (+91)" },
  { code: "+33", iso: "FR", label: "France (+33)" },
  { code: "+49", iso: "DE", label: "Germany (+49)" },
  { code: "+377", iso: "MC", label: "Monaco (+377)" },
];

export const INVESTMENT_BUDGETS = [
  "AED 2M – AED 5M (Golden Visa Entry)",
  "AED 5M – AED 10M (Waterfront Residences)",
  "AED 10M – AED 20M (Sky Villas & Penthouses)",
  "AED 20M+ (Trophy Portfolio Allocation)",
];

export function formatAed(amount: number): string {
  return `AED ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatAedCompact(amount: number): string {
  const millions = amount / 1_000_000;
  const formatted = Number.isInteger(millions)
    ? millions.toFixed(0)
    : millions.toFixed(millions * 10 % 1 === 0 ? 1 : 2);
  return `AED ${formatted}M`;
}

export function formatUsd(aedAmount: number): string {
  const usd = Math.round(aedAmount / AED_PER_USD);
  return `USD ${usd.toLocaleString("en-US")}`;
}

export function getBudgetTierForValue(aedAmount: number): string {
  if (aedAmount >= 20_000_000) return INVESTMENT_BUDGETS[3];
  if (aedAmount >= 10_000_000) return INVESTMENT_BUDGETS[2];
  if (aedAmount >= 5_000_000) return INVESTMENT_BUDGETS[1];
  return INVESTMENT_BUDGETS[0];
}
