"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Settings2 } from "lucide-react";

const faqs = [
  {
    question: "What types of plastic recycling machines does Dharam Engg Work manufacture?",
    answer:
      "Dharam Engg Work manufactures plastic recycling and processing machinery, including vented extruders, two-stage granule machines, die face cutter granule machines, Thermocol and EPS recycling machines, mixture machines, and agglomerators.",
  },
  {
    question: "What is the price of a plastic granule machine?",
    answer:
      "The price of a plastic granule machine depends on machine type, production capacity, material specifications, configuration, and technical requirements. Contact Dharam Engg Work for a machine price quotation based on your specific needs.",
  },
  {
    question: "What is the cost of a Thermocol and EPS recycling machine?",
    answer:
      "The cost of a Thermocol and EPS recycling machine varies according to processing capacity, machine configuration, and application requirements. Contact Dharam Engg Work to discuss your requirements and request a customized price estimate.",
  },
  {
    question: "What factors affect the cost of plastic recycling machinery?",
    answer:
      "The cost of plastic recycling machinery depends on production capacity, automation level, machine specifications, motor power, material compatibility, and additional equipment requirements. Choosing the right configuration helps meet your processing needs and budget.",
  },
  {
    question: "How can I get a quotation for plastic processing machines from Dharam Engg Work?",
    answer:
      "To get a quotation, contact Dharam Engg Work with details about your required machine, plastic material, desired production capacity, and application. Our team can help you explore suitable machinery options and obtain a price quotation based on your requirements.",
  },
  {
    question: "What types of plastic recycling machines does Dharam Engg Work manufacture?",
    answer:
      "Dharam Engg Work manufactures plastic recycling and processing machinery, including vented extruders, two-stage granule machines, die face cutter granule machines, Thermocol and EPS recycling machines, mixture machines, and agglomerators.",
  },
  {
    question: "What is the price of a plastic granule machine?",
    answer:
      "The price of a plastic granule machine depends on machine type, production capacity, material specifications, configuration, and technical requirements. Contact Dharam Engg Work for a machine price quotation based on your specific needs.",
  },
  {
    question: "What is the cost of a Thermocol and EPS recycling machine?",
    answer:
      "The cost of a Thermocol and EPS recycling machine varies according to processing capacity, machine configuration, and application requirements. Contact Dharam Engg Work to discuss your requirements and request a customized price estimate.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState("");

  return (
    <section className="bg-white py-6 sm:py-13">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* =====================================================
            MAIN GRID
        ====================================================== */}
      <div className="flex flex-col-reverse gap-4 md:gap-7 lg:grid lg:grid-cols-[1fr_1fr]">

          {/* =================================================
              FAQ ACCORDION
          ================================================= */}
          <div className="space-y-3">

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${isOpen
                      ? "border-[#1261A0]/20 bg-[#F4F9FD] shadow-[0_8px_30px_rgba(7,91,150,0.06)]"
                      : "border-gray-100 bg-white hover:border-[#1261A0]/15 hover:shadow-sm"
                    }`}
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-5 p-3 md:py-6 text-left sm:px-6"
                  >

                    <span className="flex items-center gap-3">

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors ${isOpen
                            ? "bg-[#0d2461] text-white"
                            : "bg-[#EAF4FB] text-[#0d2461]"
                          }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm font-semibold leading-5 text-[#18232C] sm:text-[15px]">
                        {faq.question}
                      </span>

                    </span>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                          ? "bg-[#0d2461] text-white"
                          : "bg-gray-100 text-gray-500"
                        }`}
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                          }`}
                      />
                    </span>

                  </button>


                  {/* Answer */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                      }`}
                  >

                    <div className="min-h-0 overflow-hidden">

                      <div className="border-t border-[#1261A0]/10 px-5 pb-5 pt-4  sm:px-6 sm:pl-[68px]">

                        <p className="max-w-xl text-sm leading-6 text-gray-500">
                          {faq.answer}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>


          {/* =================================================
              RIGHT INFORMATION CARD
          ================================================= */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[#F4F8FB] p-4 sm:p-6">

  {/* Heading */}
  <div className="px-1">
    <div className="flex items-center gap-2">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E1F0FA]">
        <Settings2
          size={14}
          className="text-[#0d2461]"
        />
      </div>

      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0d2461]">
        FAQs
      </span>
    </div>

    <h2 className="mt-4 max-w-xl text-2xl font-semibold leading-[1.08] tracking-tight text-[#111C24] sm:text-4xl">
      Answers to Your Most
      <br className="hidden sm:block" />
      Common Machinery Questions
    </h2>

    <p className="mt-2 max-w-lg text-sm leading-6 text-gray-500 md:mt-4">
      Find answers to common questions about our plastic processing
      machinery, applications, selection and customer support.
    </p>
  </div>

  {/* Image */}
  <div className="relative mt-7 h-[280px] shrink-0 overflow-hidden rounded-2xl sm:h-[340px] lg:h-[390px]">
    <Image
      src="/faq.avif"
      alt="Dharam Engg. Works Plastic Processing and Recycling Machinery"
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
      className="object-cover object-center transition-transform duration-700 hover:scale-105"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#061A2A]/50 via-transparent to-transparent" />

    {/* Floating Stat */}
    <div className="absolute bottom-4 left-4 rounded-2xl bg-white/95 px-5 py-4 shadow-[0_10px_35px_rgba(0,0,0,0.15)] backdrop-blur-md sm:bottom-5 sm:left-5">
      <div className="text-3xl font-bold tracking-tight text-[#0d2461]">
        100+
      </div>

      <div className="mt-0.5 text-xs font-medium text-gray-600">
        Customers Served
      </div>
    </div>
  </div>

  {/* Bottom Company Branding */}
  <div className="hidden md:block mt-auto pt-6 md:pt-8">
    <div className="border-t border-[#0d2461]/10 pt-5">

      <h2 className="text-center text-[clamp(24px,3.5vw,44px)] font-extrabold uppercase leading-none tracking-[-0.05em] text-[#0d2461]">
        Dharam Engg. Works
      </h2>

      <p className="mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.18em] text-gray-500 sm:text-[11px]">
        Plastic Processing & Recycling Machinery
      </p>

    </div>
  </div>

</div>

        </div>

      </div>
    </section>
  );
}