import type { Metadata } from "next";
import "./globals.css";
import { Figtree } from "next/font/google";
import { clinic } from "./clinic";

const font = Figtree({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${clinic.name} | Dentist in ${clinic.city}`,
  description: `Family, cosmetic and emergency dentistry in ${clinic.city}.`,
  robots: { index: false }, // demo only: keep it out of Google
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={font.className}>{children}</body>
    </html>
  );
}
