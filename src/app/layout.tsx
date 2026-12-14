import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURELIA ESTATES DUBAI | Private Off-Plan Waterfront Advisory — DIFC",
  description:
    "Exclusive pre-launch access to Palm Jumeirah, Downtown Dubai, and Dubai Marina waterfront residences. RERA certified brokerage offering 0% commission direct developer pricing and 10-year UAE Golden Visa advisory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-alabaster text-espresso font-sans antialiased selection:bg-champagne/25 selection:text-espresso overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
