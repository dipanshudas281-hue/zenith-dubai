"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AureliaCrest, WhatsAppIcon } from "./BrandIcons";
import { WHATSAPP_LINK_BASE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionReveal";

interface NavbarProps {
  onOpenViewingModal: () => void;
}

const NAV_LINKS = [
  { label: "Off-Plan Portfolio", href: "#portfolio" },
  { label: "Golden Visa", href: "#golden-visa" },
  { label: "ROI Calculator", href: "#roi-calculator" },
  { label: "Private Advisory", href: "#advisory" },
];

export function Navbar({ onOpenViewingModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappHref = `${WHATSAPP_LINK_BASE}?text=${encodeURIComponent(
    "Hello Aurelia Estates Dubai, I would like to inquire about pre-launch waterfront allocations."
  )}`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-alabaster/95 backdrop-blur-md border-b border-linen shadow-editorial-sm"
            : "bg-alabaster/80 backdrop-blur-sm border-b border-linen/50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Aurelia Estates Dubai Home"
          >
            <AureliaCrest className="w-8 h-8 text-champagne transition-transform duration-500 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-[22px] sm:text-2xl font-medium tracking-[0.22em] text-espresso">
                AURELIA
              </span>
              <span className="text-[9px] uppercase tracking-[0.32em] text-espresso-soft mt-1">
                Estates Dubai • DIFC
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] font-medium tracking-[0.06em] text-espresso-muted hover:text-espresso transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-champagne hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Private WhatsApp Concierge"
              className="w-10 h-10 rounded-full border border-emeraldLuxury/25 bg-emeraldLuxury/[0.05] text-emeraldLuxury hover:bg-emeraldLuxury hover:text-white hover:border-emeraldLuxury flex items-center justify-center transition-all duration-300"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>
            <button
              type="button"
              onClick={onOpenViewingModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso text-alabaster text-[12px] font-medium uppercase tracking-[0.14em] hover:bg-champagne hover:text-espresso transition-all duration-300 border border-espresso hover:border-champagne"
            >
              <span>Book Private Viewing</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-10 h-10 rounded-full border border-emeraldLuxury/25 bg-emeraldLuxury/[0.06] text-emeraldLuxury flex items-center justify-center"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="w-10 h-10 border border-linen bg-white text-espresso flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 lg:hidden bg-espresso/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-sm bg-alabaster border-l border-linen flex flex-col justify-between p-6 sm:p-8"
              aria-label="Mobile Navigation Drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-linen">
                  <div className="flex items-center gap-2.5">
                    <AureliaCrest className="w-7 h-7 text-champagne" />
                    <span className="font-serif text-xl tracking-[0.22em] text-espresso font-medium">
                      AURELIA
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 border border-linen bg-white text-espresso flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-linen/70">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-4 font-serif text-2xl text-espresso hover:text-champagne-dark transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-champagne" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-linen space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenViewingModal();
                  }}
                  className="w-full py-3.5 px-5 bg-espresso text-alabaster text-xs font-medium uppercase tracking-[0.16em] hover:bg-champagne hover:text-espresso transition-colors"
                >
                  Book Private Viewing
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 border border-emeraldLuxury/30 bg-emeraldLuxury/[0.06] text-emeraldLuxury text-xs font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="text-[11px] text-center text-espresso-soft pt-1">
                  DIFC Gate Village • RERA Certified Brokerage
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
