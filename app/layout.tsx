import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://m7mdd77.github.io"),
  title: "Mohammed Saleh — Cybersecurity Student & Builder",
  description:
    "Mohammed Saleh’s project index and field notes on web products, security and automation in Bahrain.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Mohammed Saleh — Selected Work",
    description:
      "Products, security research, smart contracts, and automation from Bahrain.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mohammed Saleh — Cybersecurity Student & Builder",
    description: "Products, security research, smart contracts, and automation from Bahrain.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
