import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Texas Solar Cost Calculator 2026 — Free Instant Estimate by City",
  description:
    "Get a precise solar installation estimate for your Texas city — including 30% Federal ITC, utility-specific rates, and local incentives. Free, instant, no registration.",
  keywords: "texas solar calculator, solar cost texas, solar panels texas 2026, solar estimate houston dallas austin",
  openGraph: {
    title: "Texas Solar Cost Calculator 2026",
    description: "Free instant solar estimate for 30 Texas cities.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
