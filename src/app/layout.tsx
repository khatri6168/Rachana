import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { company } from "@/data/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import BackToTop from "@/components/ui/BackToTop";
import QuickContact from "@/components/ui/QuickContact";
import { IntroProvider } from "@/components/ui/IntroContext";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: company.name,
  description: company.tagline,
  foundingDate: String(company.founded),
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ahmedabad",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    postalCode: "380009",
    addressCountry: "IN",
  },
  areaServed: "India",
  knowsAbout: ["Bridge construction", "Flyovers", "Highways", "Government infrastructure"],
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${company.name} — Government Bridge & Infrastructure Contractors`,
  description: `${company.tagline} ${company.subTagline}`,
  keywords: [
    "bridge construction",
    "government bridge contractor",
    "flyover contractor",
    "highway construction",
    "EPC contractor Gujarat",
    "infrastructure company Ahmedabad",
    "Rachana Construction",
  ],
  openGraph: {
    title: `${company.name} — Government Bridge & Infrastructure Contractors`,
    description: company.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <SmoothScroll>
          <IntroProvider>
            <Preloader />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <BackToTop />
            <QuickContact />
          </IntroProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
