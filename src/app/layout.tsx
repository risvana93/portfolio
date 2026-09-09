import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Fathimath Risvana M | Full Stack Developer in Kerala",
  description:
    "Full Stack Developer in Kerala building products with React, Next.js, Node.js, GraphQL, and TypeScript — WhatsApp commerce, rewards platforms, and more.",
  openGraph: {
    title: "Fathimath Risvana M | Full Stack Developer in Kerala",
    description:
      "Full Stack Developer in Kerala building products with React, Next.js, Node.js, GraphQL, and TypeScript.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable} h-full`}>
      <body className="min-h-full antialiased atmosphere">{children}</body>
    </html>
  );
}
