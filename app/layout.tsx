import type { Metadata } from "next";
import { Courier_Prime, Space_Mono } from "next/font/google";
import "./globals.css";
import BCIDisclaimer from "@/components/BCIDisclaimer";

// Font Configurations
const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-courier-prime',
  display: 'swap',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "A & A Legal Consultancy | Advocates & Legal Consultants",
  description: "A & A Legal Consultancy - Professional legal services in Barh, Patna. Areas of practice include Civil Litigation, Property Law, and Cyber Law matters.",
  keywords: ["legal services", "advocates", "legal consultancy", "civil litigation", "property law", "Barh", "Patna", "Bihar"],
  authors: [{ name: "A & A Legal Consultancy" }],
  openGraph: {
    title: "A & A Legal Consultancy",
    description: "Professional legal services in Barh, Patna. Civil Litigation, Property Law, and Cyber Law matters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${courierPrime.variable} ${spaceMono.variable} font-mono antialiased bg-paper text-ink`}
      >
        <BCIDisclaimer />
        {children}
      </body>
    </html>
  );
}
