import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google';
import "./globals.css";

const fontBody = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body', 
  display: 'swap',
});


const fontDisplay = Outfit({
  subsets: ['latin'],
  variable: '--font-display', 
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Geouthpex Concept | Surveying, Architecture & Real Estate",
  description: "Geouthpex Concept Nig. Ltd (BN: 7788245) — Genuine land surveying, registered survey plans, 2D/3D architectural design, property verification, documentation, and real estate in Nigeria.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
     className={`${fontBody.variable} ${fontDisplay.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
