import React from "react";
import Link from "next/link";
import {
  FileText,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Building2,
} from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | Dharam Engg. Works",
  description:
    "Read the terms and conditions of Dharam Engg. Works regarding website usage, product information, orders, payments, delivery, and services.",
  alternates: {
    canonical:
      "https://plasticprocessingmachine.com/terms-and-conditions",
  },
};

const termsSections = [
  {
    id: "01",
    title: "Use of Website",
    points: [
      "You agree to use this website for lawful purposes only.",
      "You must not misuse, disrupt, or attempt unauthorized access.",
      "All content is for informational and commercial use only.",
    ],
  },
  {
    id: "02",
    title: "Product Information",
    points: [
      "We strive to ensure accurate product details and pricing.",
      "Minor variations may occur due to manufacturing or display.",
      "We reserve the right to update product details at any time.",
    ],
  },
  {
    id: "03",
    title: "Orders & Payments",
    points: [
      "Orders are confirmed only after successful payment.",
      "We reserve the right to cancel or refuse any order.",
      "Pricing and availability are subject to change without notice.",
    ],
  },
  {
    id: "04",
    title: "Shipping & Delivery",
    points: [
      "Delivery timelines are estimates and may vary.",
      "Delays due to external factors may be beyond our control.",
      "Refer to our Shipping Policy for detailed information.",
    ],
  },
  {
    id: "05",
    title: "Returns & Refunds",
    points: [
      "Returns are subject to our Return & Refund Policy.",
      "Certain items may not be eligible for return.",
      "Refunds are processed after inspection and approval.",
    ],
  },
  {
    id: "06",
    title: "Limitation of Liability",
    description:
      "To the extent permitted by applicable law, Dharam Engg. Works shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services.",
  },
  {
    id: "07",
    title: "Intellectual Property",
    description:
      "All content on this website, including text, images, and logos, is the property of Dharam Engg. Works or its respective rights holders and may not be used without permission.",
  },
  {
    id: "08",
    title: "Policy Updates",
    description:
      "We reserve the right to update these terms from time to time. Changes will be effective once posted on this page, subject to applicable law.",
  },
];

const contactDetails = [
  {
    icon: Building2,
    title: "Company",
    value: "Dharam Engg. Works",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 99999 46284",
    href: "tel:+919999946284",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "info@dharamenggwork.com",
    href: "mailto:info@dharamenggwork.com",
  },
  {
    icon: MapPin,
    title: "Office Address",
    value:
      "Plot No. 19, Pocket G,\nDSIIDC Sector-5, Bawana Industrial Area,\nNorth West Delhi, India",
    href: "https://maps.app.goo.gl/q27RdELNotqVzsgb9",
    external: true,
  },
];

export default function TermsAndConditions() {
  return (
    <main className="bg-[#e9edf5]">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#0d2461] mt-20 py-10 text-white sm:py-14">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-24 -top-40 h-[450px] w-[450px] rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -right-12 -top-28 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/70"
          >
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span
              aria-current="page"
              className="text-white"
            >
              Terms & Conditions
            </span>
          </nav>

          <div className="flex items-center justify-between gap-8">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">
                <FileText size={16} />
                Website Terms of Use
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Terms & Conditions
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
                These terms govern your use of Dharam Engg.
                Works’ website and services. By accessing or
                purchasing from us, you agree to comply with
                the following terms and conditions.
              </p>
            </div>

            {/* Desktop Icon */}
            <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 lg:flex">
              <FileText
                size={80}
                strokeWidth={1.2}
                className="text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Terms & Conditions Content */}
      <section className="py-8 sm:py-12 ">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
            {/* Sticky Sidebar */}
            <aside className="hidden rounded-2xl border border-[#0d2461]/10 bg-white p-6 md:sticky md:top-32 md:block">
              <h2 className="mb-5 border-b border-[#e9edf5] pb-4 text-lg font-bold text-[#0d2461]">
                Table of Contents
              </h2>

              <nav
                aria-label="Table of contents"
                className="space-y-2"
              >
                {termsSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#section-${section.id}`}
                    className="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition-all hover:bg-[#e9edf5] hover:text-[#0d2461]"
                  >
                    <span className="font-semibold text-[#0d2461]">
                      {section.id}.
                    </span>

                    <span>{section.title}</span>
                  </a>
                ))}

                <a
                  href="#contact-us"
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-600 transition-all hover:bg-[#e9edf5] hover:text-[#0d2461]"
                >
                  <span className="font-semibold text-[#0d2461]">
                    09.
                  </span>

                  Contact Us
                </a>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="min-w-0 rounded-2xl border border-[#0d2461]/10 bg-white p-5 sm:p-8 lg:p-10">
              {/* Introduction */}
              <div className="mb-8 rounded-xl border-l-4 border-[#0d2461] bg-[#e9edf5] p-5 sm:p-6">
                <p className="text-sm leading-7 text-gray-700 sm:text-base">
                  Welcome to{" "}
                  <strong className="text-[#0d2461]">
                    Dharam Engg. Works
                  </strong>
                  . By using our website, purchasing our
                  products, or engaging with our services,
                  you agree to the following terms and
                  conditions. Please read them carefully
                  before proceeding.
                </p>
              </div>

              {/* Terms Sections */}
              <div className="space-y-8">
                {termsSections.map((section) => (
                  <article
                    key={section.id}
                    id={`section-${section.id}`}
                    className="scroll-mt-32 border-b border-[#e9edf5] pb-8"
                  >
                    {/* Section Heading */}
                    <div className="mb-4 flex items-center gap-3 sm:gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-sm font-bold text-white sm:h-12 sm:w-12 sm:text-base">
                        {section.id}
                      </span>

                      <h2 className="text-lg font-bold text-[#0d2461] sm:text-xl lg:text-2xl">
                        {section.title}
                      </h2>
                    </div>

                    {/* Description */}
                    {section.description && (
                      <p className="text-sm leading-7 text-gray-600 sm:text-base">
                        {section.description}
                      </p>
                    )}

                    {/* Bullet Points */}
                    {section.points && (
                      <ul className="space-y-3">
                        {section.points.map(
                          (point, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-3 text-sm leading-7 text-gray-600 sm:text-base"
                            >
                              <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#0d2461]" />

                              <span>{point}</span>
                            </li>
                          )
                        )}
                      </ul>
                    )}
                  </article>
                ))}
              </div>

              {/* Contact Section */}
              <article
                id="contact-us"
                className="scroll-mt-32 pt-8"
              >
                <div className="mb-4 flex items-center gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-sm font-bold text-white sm:h-12 sm:w-12 sm:text-base">
                    09
                  </span>

                  <h2 className="text-lg font-bold text-[#0d2461] sm:text-xl lg:text-2xl">
                    Contact Us
                  </h2>
                </div>

                <p className="mb-6 text-sm leading-7 text-gray-600 sm:text-base">
                  For any questions regarding these terms
                  and conditions, please contact us:
                </p>

                {/* Contact Details */}
                <div className="rounded-2xl bg-[#e9edf5] p-5 sm:p-7">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {contactDetails.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.title}
                          className="flex items-start gap-3"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-white">
                            <Icon size={20} />
                          </div>

                          <div className="min-w-0">
                            <h3 className="mb-1 text-sm font-semibold text-[#0d2461]">
                              {item.title}
                            </h3>

                            {item.href ? (
                              <a
                                href={item.href}
                                target={
                                  item.external
                                    ? "_blank"
                                    : undefined
                                }
                                rel={
                                  item.external
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className="whitespace-pre-line break-words text-sm leading-6 text-gray-700 transition-colors hover:text-[#0d2461] hover:underline"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="text-sm leading-6 text-gray-700">
                                {item.value}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>

              {/* Related Policy */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e9edf5] pt-6">
                <p className="text-sm text-gray-600">
                  Learn more about how we protect your
                  personal information.
                </p>

                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0d2461] hover:underline"
                >
                  Privacy Policy
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}