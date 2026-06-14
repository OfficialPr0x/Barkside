import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site, hours } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://barkside.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Barkside Pets | Natural & Holistic Pet Supplies in Fernie, BC",
    template: "%s | Barkside Pets",
  },
  description:
    "Barkside Pets is an independent, community-driven pet supply store in Fernie, BC. Natural and holistic food, raw nutrition, treats and adventure gear for dogs, cats and small animals.",
  keywords: [
    "Barkside Pets",
    "Fernie pet store",
    "raw dog food Fernie",
    "holistic pet food BC",
    "natural pet supplies",
    "adventure dog gear",
  ],
  openGraph: {
    title: "Barkside Pets | Natural & Holistic Pet Supplies in Fernie, BC",
    description:
      "Natural and holistic nutrition and adventure gear for active mountain pets. Locally owned in Fernie, British Columbia.",
    url: siteUrl,
    siteName: "Barkside Pets",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: site.socialImageUrl,
        width: 1200,
        height: 630,
        alt: "Happy Pets. Happy People. Barkside Pets in Fernie, BC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Barkside Pets | Natural & Holistic Pet Supplies in Fernie, BC",
    description:
      "Natural and holistic nutrition and adventure gear for active mountain pets. Locally owned in Fernie, British Columbia.",
    images: [site.socialImageUrl],
  },
  alternates: { canonical: siteUrl },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: site.name,
  description: site.description,
  url: siteUrl,
  telephone: site.phoneDisplay,
  email: site.email,
  priceRange: "$$",
  foundingDate: String(site.established),
  sameAs: [site.facebook.url],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: "CA",
  },
  openingHoursSpecification: hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${h.day}`,
    opens: h.day === "Sunday" ? "12:00" : "10:00",
    closes: h.day === "Sunday" ? "17:00" : "18:00",
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-paper bg-paper-grain text-ink min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
