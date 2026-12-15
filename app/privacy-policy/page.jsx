import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Building2,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Dharam Engg. Works",
  description:
    "Read the Privacy Policy of Dharam Engg. Works to learn how we collect, use, protect, and manage your personal information when you visit our website.",
  alternates: {
    canonical: "https://plasticprocessingmachine.com/privacy-policy",
  },
};

const privacySections = [
  {
    id: "01",
    title: "Information We Collect",
    points: [
      "Name, phone number, and email address.",
      "Billing and shipping address.",
      "Order and transaction details.",
      "Website usage data (cookies, IP address, browser information).",
    ],
  },
  {
    id: "02",
    title: "How We Use Your Information",
    points: [
      "To process and deliver your orders.",
      "To communicate order updates and provide support.",
      "To improve our website and services.",
      "To send important notifications or offers (if opted in).",
    ],
  },
  {
    id: "03",
    title: "Data Protection",
    description:
      "We implement appropriate security measures to protect your personal data from unauthorized access, misuse, or disclosure.",
  },
  {
    id: "04",
    title: "Sharing of Information",
    points: [
      "We do not sell or rent your personal information to third parties.",
      "Information may be shared with trusted service providers (logistics, payment gateways) for order fulfillment.",
      "We may disclose data if required by law or legal authorities.",
    ],
  },
  {
    id: "05",
    title: "Cookies",
    description:
      "Our website may use cookies to enhance user experience, analyze traffic, and improve functionality. You can choose to disable cookies through your browser settings.",
  },
  {
    id: "06",
    title: "Your Rights",
    points: [
      "You can request access to your personal data.",
      "You can request correction or deletion of your data.",
      "You can opt out of marketing communications.",
    ],
  },
  {
    id: "07",
    title: "Policy Updates",
    description:
      "We may update this Privacy Policy from time to time. Changes will be posted on this page with updated dates.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="bg-[#e9edf5]">

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#0d2461] py-12 text-white sm:py-14 ">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-24 -top-40 h-[450px] w-[450px] rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -right-12 -top-28 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-white/5" />

        <div className="relative mx-auto mt-20 max-w-[1280px] px-5 sm:px-8">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-white/70">
            <Link
              href="/"
              className="transition-colors hover:text-white"
            >
              Home
            </Link>

            <ChevronRight size={15} />

            <span className="text-white">
              Privacy Policy
            </span>
          </div>

          <div className="flex items-center justify-between gap-8">

            <div className="max-w-3xl">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest">
                <ShieldCheck size={16} />
                Your Privacy Matters
              </div>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Privacy Policy
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base lg:text-lg">
                At Dharam Engg. Works, we value your privacy
                and are committed to protecting your personal
                information. This policy explains how we collect,
                use, and safeguard your data.
              </p>

            </div>

            {/* Desktop Icon */}
            <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-3xl border border-white/15 bg-white/10 lg:flex">
              <ShieldCheck
                size={80}
                strokeWidth={1.2}
                className="text-white"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-8 sm:py-12 ">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">

          <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">

            {/* Sidebar */}
            <aside className="hidden rounded-2xl border border-[#0d2461]/10 bg-white p-6 md:sticky md:top-32 lg:block">

              <h2 className="mb-5 border-b border-[#e9edf5] pb-4 text-lg font-bold text-[#0d2461]">
                Table of Contents
              </h2>

              <nav className="space-y-2">
                {privacySections.map((section) => (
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
                    08.
                  </span>

                  Contact Us
                </a>
              </nav>

            </aside>

            {/* Main Content */}
            <div className="rounded-2xl border border-[#0d2461]/10 bg-white p-5 sm:p-8 lg:p-10">

              {/* Introduction */}
              <div className="mb-8 rounded-xl border-l-4 border-[#0d2461] bg-[#e9edf5] p-5 sm:p-6">
                <p className="text-sm leading-7 text-gray-700 sm:text-base">
                  At{" "}
                  <strong className="text-[#0d2461]">
                    Dharam Engg. Works
                  </strong>
                  , we are committed to protecting your privacy.
                  This Privacy Policy outlines how we collect,
                  use, and protect your personal information
                  when you use our website or services.
                </p>
              </div>

              {/* Policy Sections */}
              <div className="space-y-8">
                {privacySections.map((section) => (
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
                        {section.points.map((point, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-sm leading-7 text-gray-600 sm:text-base"
                          >
                            <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[#0d2461]" />

                            <span>{point}</span>
                          </li>
                        ))}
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
                    08
                  </span>

                  <h2 className="text-lg font-bold text-[#0d2461] sm:text-xl lg:text-2xl">
                    Contact Us
                  </h2>

                </div>

                <p className="mb-6 text-sm leading-7 text-gray-600 sm:text-base">
                  If you have any questions regarding this
                  Privacy Policy, please contact us:
                </p>

                <div className="rounded-2xl bg-[#e9edf5] p-5 sm:p-7">

                  <div className="grid gap-6 sm:grid-cols-2">

                    {/* Company */}
                    <div className="flex items-start gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-white">
                        <Building2 size={20} />
                      </div>

                      <div>
                        <h3 className="mb-1 text-sm font-semibold text-[#0d2461]">
                          Company
                        </h3>

                        <p className="text-sm leading-6 text-gray-700">
                          Dharam Engg. Works
                        </p>
                      </div>

                    </div>

                    {/* Phone */}
                    <div className="flex items-start gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-white">
                        <Phone size={20} />
                      </div>

                      <div>
                        <h3 className="mb-1 text-sm font-semibold text-[#0d2461]">
                          Phone
                        </h3>

                        <a
                          href="tel:+919999946284"
                          className="text-sm leading-6 text-gray-700 hover:text-[#0d2461] hover:underline"
                        >
                          +91 99999 46284
                        </a>
                      </div>

                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-white">
                        <Mail size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="mb-1 text-sm font-semibold text-[#0d2461]">
                          Email Address
                        </h3>

                        <a
                          href="mailto:info@dharamenggwork.com"
                          className="break-all text-sm leading-6 text-gray-700 hover:text-[#0d2461] hover:underline"
                        >
                          info@dharamenggwork.com
                        </a>
                      </div>

                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-3">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0d2461] text-white">
                        <MapPin size={20} />
                      </div>

                      <div>
                        <h3 className="mb-1 text-sm font-semibold text-[#0d2461]">
                          Office Address
                        </h3>

                        <a
                          href="https://maps.app.goo.gl/q27RdELNotqVzsgb9"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm leading-6 text-gray-700 hover:text-[#0d2461] hover:underline"
                        >
                          Plot No. 19, Pocket G,
                          <br />
                          DSIIDC Sector-5, Bawana Industrial Area,
                          <br />
                          North West Delhi, India
                        </a>
                      </div>

                    </div>

                  </div>
                </div>

              </article>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}