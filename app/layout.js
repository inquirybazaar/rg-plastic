import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/compoents/layout/Navbar";
import Footer from "@/compoents/layout/Footer";
import StickyButton from "@/compoents/layout/StickyButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://plasticprocessingmachine.com"),

  title: "Plastic Processing Machine & Recycling Machinery Manufacturer",

  description:
    "Dharam Engg. Works is a leading plastic processing Machine and recycling machinery manufacturer in India. Explore granule machines, extruders, recycling machines and industrial solutions.",
};

// JSON-LD Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://plasticprocessingmachine.com/#organization",
      name: "Dharam Engg. Works",
      url: "https://plasticprocessingmachine.com/",
      description:
        "Manufacturer of plastic processing and recycling machinery, providing industrial machinery solutions.",
      knowsAbout: [
        "Plastic Processing Machinery",
        "Plastic Recycling Machinery",
        "Plastic Manufacturing Equipment",
        "Plastic Extrusion Machinery",
        "Plastic Processing Technology",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://plasticprocessingmachine.com/#website",
      url: "https://plasticprocessingmachine.com/",
      name: "Plastic Processing Machine",
      publisher: {
        "@id": "https://plasticprocessingmachine.com/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://plasticprocessingmachine.com/#webpage",
      url: "https://plasticprocessingmachine.com/",
      name: "Plastic Processing Machine Manufacturer in India",
      description:
        "Explore plastic processing and recycling machinery manufactured by Dharam Engg. Works for industrial plastic manufacturing applications.",
      isPartOf: {
        "@id": "https://plasticprocessingmachine.com/#website",
      },
      about: {
        "@id": "https://plasticprocessingmachine.com/#organization",
      },
      breadcrumb: {
        "@id": "https://plasticprocessingmachine.com/#breadcrumb",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://plasticprocessingmachine.com/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://plasticprocessingmachine.com/",
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} font-sans h-full antialiased`}
    >
      <head>
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Clarity+City:ital,wght@0,100..900;1,100..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');
          `}
        </style>

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="min-h-full clarity flex flex-col">
        <Navbar />

        {children}

        <Footer />

        <StickyButton />
      </body>
    </html>
  );
}