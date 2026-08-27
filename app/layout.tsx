import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohammed-builds.choggyacc.chatgpt.site"),
  title: "Mohammed — Builder, Security Researcher, AI Practitioner",
  description:
    "Bahrain-based builder creating useful products, security research, smart contracts, and evidence-backed automation.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Mohammed — I build the useful part, then test the rest.",
    description:
      "Products, security research, smart contracts, and automation from Bahrain.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mohammed — Security Researcher and AI Builder" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed — Builder & Security Researcher",
    description: "Products, security research, smart contracts, and automation from Bahrain.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
