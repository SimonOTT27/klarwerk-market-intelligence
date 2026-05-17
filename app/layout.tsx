import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veyra Scout — Klarwerk Market Intelligence",
  description: "KI-gestützte Marktanalysen für KMU, Gründer und Agenturen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full">
      <body className={`${inter.className} min-h-full bg-[#07100d] text-[#e4eeea] antialiased`}>
        {children}
      </body>
    </html>
  );
}
