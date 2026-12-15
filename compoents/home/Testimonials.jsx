"use client";

import { useEffect, useState } from "react";
import { BsFillChatQuoteFill } from "react-icons/bs";
import { FiArrowRight, FiCheckCircle, FiStar } from "react-icons/fi";
import PopupForm from "../PopupForm";



const testimonials = [
  {
    quote:
      "Dharam Engg Work provided us with a practical plastic granule machine solution. The machine meets our processing requirements, and we appreciate their professional approach.",
    attribution: "Plastic Recycling Business Owner",
  },
  {
    quote:
      "We were looking for dependable plastic recycling machinery, and Dharam Engg Work offered a suitable solution for our requirements. The overall experience was positive.",
    attribution: "Industrial Manufacturer",
  },
  {
    quote:
      "The team at Dharam Engg Work understood our machinery requirements and guided us toward a suitable solution. Their communication and support were appreciated.",
    attribution: "Production Unit Manager",
  },
  {
    quote:
      "We purchased machinery for our plastic recycling operations and found the solution suitable for our production needs. We value their industry experience and technical knowledge.",
    attribution: "Plastic Processing Company",
  },
  {
    quote:
      "Dharam Engg Work demonstrated a good understanding of plastic processing machinery. Their experience and customer-focused approach helped us evaluate the right equipment for our business.",
    attribution: "Recycling Industry Professional",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];
  const [isPopupOpen, setIsPopupOpen] = useState(false);


  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveIndex((index) => (index + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-6 sm:py-13"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#008f82]/[0.035] blur-3xl" />

        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#008f82]/[0.025] blur-3xl" />

        <div
          className="absolute bottom-0 left-0 h-64 w-1/3 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(#162321 1px, transparent 1px), linear-gradient(90deg, #162321 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">

        {/* =================================================
            MAIN GRID
        ================================================== */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20">

          {/* =================================================
              LEFT SIDE
          ================================================== */}
          <div className="relative lg:col-span-6">

            {/* Label */}
            <div className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0d2461]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eaf5f2]">
                <BsFillChatQuoteFill className="text-[12px]" />
              </span>

              Client Testimonials
            </div>

            {/* Heading */}
            <h2 className="max-w-[620px] text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#162321] sm:text-[46px] ">
              Trusted by Manufacturers for{" "}
              <span className="text-[#0d2461]">
                Reliable Performance
              </span>
            </h2>

            {/* CTA */}
            <a
              href="#contact-quote-section"
              className="group mt-4 md:mt-7 inline-flex h-11 items-center gap-2 rounded-lg bg-[#0d2461] px-5 text-[12px] font-bold text-white shadow-[0_8px_20px_rgba(0,143,130,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a4b7d]"
            >
              Discuss Your Requirement

              <FiArrowRight className="text-[15px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {/* =================================================
                TESTIMONIAL IMAGE
            ================================================== */}
            <div className="relative mt-10 max-w-[620px]">

              {/* Main image */}
              <div className="relative overflow-hidden rounded-2xl bg-[#e9f0ee] shadow-[0_18px_45px_rgba(0,0,0,0.10)]">
                <div className="aspect-[1.55/1]">
                  <img
                    src="/testi.jpg"
                    alt="Plastic Recycling Machinery Manufacturing Team"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                {/* Bottom image label */}
                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-[#101d1b]/80 p-3 md:p-4 text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-5">
                  <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/50">
                    Customer Experience
                  </div>

                  <div className="mt-1 leading-4 md:leading-6 text-[14px] font-bold sm:text-[16px]">
                    Precision machines. Consistent production.
                  </div>
                </div>
              </div>

              {/* =================================================
                  RATING CARD
              ================================================== */}
              <div className="absolute -right-2 -top-7 w-[155px] rounded-2xl border border-[#e3eae7] bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.10)] sm:-right-5 sm:w-[175px] sm:p-5">

                {/* Stars */}
                <div className="mb-2 flex gap-1 text-[#f39a0a]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar
                      key={star}
                      className="fill-current text-[14px]"
                    />
                  ))}
                </div>

                <div className="text-[42px] font-extrabold leading-none tracking-[-0.04em] text-[#162321] sm:text-[48px]">
                  4.8
                </div>

                <div className="mt-1 text-[10px] font-semibold text-[#7b8582]">
                  Client Rating
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#093372]">
                  <FiCheckCircle className="text-[12px]" />
                  Verified Feedback
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-bl-2xl border-b border-l border-[#008f82]/20" />
            </div>
          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================== */}
          <div className="lg:col-span-6">

            {/* Large stat */}
            <div className="mb-8">
              <div className="text-[72px] font-extrabold leading-none tracking-[-0.06em] text-[#0d2461] sm:text-[88px]">
                25+
              </div>

              <div className="mt-1 text-[13px] font-bold uppercase tracking-[0.13em] text-[#495652]">
                Years of Engineering Experience
              </div>
            </div>

            {/* Quote */}
            <div className="relative">

              <BsFillChatQuoteFill className="absolute -left-1 -top-6 text-[50px] text-[#008f82]/10" />

              <blockquote
                aria-live="polite"
                className="relative max-w-[610px] text-[18px] font-medium tracking-[-0.015em] text-[#27332f] sm:text-[24px] "
              >
                “{testimonial.quote}”
              </blockquote>
            </div>

            {/* Divider */}
            <div className="my-4 md:my-8 h-px w-full max-w-[600px] bg-[#e5ebe8]" />

            {/* Customer */}
            <div className="flex items-center gap-4">

              {/* Avatar */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-[#eaf5f2] bg-[#eef4f2] text-[#093372]">
                <BsFillChatQuoteFill aria-hidden="true" className="text-lg" />
              </div>

              <div className="min-w-0">
                <div className="text-[14px] font-extrabold text-[#202c29]">
                  {testimonial.attribution}
                </div>
              </div>
            </div>

            <div
              role="group"
              aria-label="Choose a testimonial"
              className="mt-5 flex items-center gap-2"
            >
              {testimonials.map((item, index) => (
                <button
                  key={item.attribution}
                  type="button"
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${index === activeIndex
                      ? "w-6 bg-[#093372]"
                      : "w-2 bg-[#cbd6d2] hover:bg-[#008f82]"
                    }`}
                />
              ))}
            </div>

            {/* Trust points */}
            <div className="mt-5 md:mt-9 grid grid-cols-1 gap-1 md:gap-3 sm:grid-cols-3">

              <TrustItem text="Precision Engineering" />
              <TrustItem text="Reliable Performance" />
              <TrustItem text="Technical Support" />

            </div>

            {/* Bottom CTA */}
            <div className="mt-5 md:mt-9 flex flex-col gap-4 border-t border-[#e7ecea] pt-6 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-[#7d8784]">
                <FiCheckCircle className="text-[#093372]" />
                Built for demanding industries
              </div>

              <button
                onClick={() => setIsPopupOpen(true)}
                className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#0d2461]"
              >
                Start Your Project

                <FiArrowRight className="text-[14px] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </section>
  );
}

/* =========================================================
   TRUST ITEM
========================================================= */

function TrustItem({ text }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-[#f6f9f8] px-3 py-3">
      <FiCheckCircle className="shrink-0 text-[14px] text-[#093372]" />

      <span className="text-[14px] font-bold text-[#56625f]">
        {text}
      </span>
    </div>
  );
}