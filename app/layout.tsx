import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammed — Security Researcher & AI Builder",
  description:
    "Bahrain-based security researcher and AI builder creating useful products, on-chain systems, and evidence-backed automation.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Mohammed — I build systems, then try to break them.",
    description:
      "Selected products, security research, and automation from a Bahrain-based builder.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
