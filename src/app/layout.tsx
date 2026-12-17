import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-boardroom",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayla Majid",
  description:
    "Ayla Majid — Founder & CEO of Planetive, Global President of ACCA (first South Asian and Muslim woman elected), corporate board director, and climate finance strategist across London, the Middle East, and Pakistan.",
  openGraph: {
    title: "Ayla Majid",
    description:
      "Founder & CEO of Planetive, Global President of ACCA, and board leader working at the convergence of climate, technology, and sustainable finance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#fafbfb] font-sans text-[#111917] antialiased selection:bg-[#0a3d2e] selection:text-white">
        {children}
      </body>
    </html>
  );
}
