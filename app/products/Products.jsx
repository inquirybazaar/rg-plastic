"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  Settings2,
  CheckCircle2,
} from "lucide-react";

import { products } from "@/data/data";
import PopupForm from "@/compoents/PopupForm";
import { useState } from "react";

export default function Products() {
  let allproducts = products.length;
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <main className="bg-white text-[#101820]">

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#061A2A] pt-6 pb-6 sm:pt-35 ">

        {/* Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#1678B8]/20 blur-[120px]" />

        <div className="relative mt-25 md:mt-0 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="max-w-3xl">

            {/* Eyebrow */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#55B8F2]" />

              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#55B8F2]">
                All Products
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Machinery built
              <br />
              for{" "}
              <span className="text-[#fff]">
                performance.
              </span>
            </h1>



          </div>


          {/* Hero Bottom Stats */}
          <div className="mt-5 md:mt-14 grid max-w-3xl grid-cols-2 border-t border-white/10 sm:grid-cols-4">

            <HeroStat number={allproducts} label="All Products" />
            <HeroStat number="10+" label="Years Experience" />
            <HeroStat number="100+" label="Clients Served" />
            <HeroStat number="24/7" label="Support" />

          </div>

        </div>
      </section>


      {/* =====================================================
          PRODUCTS
      ====================================================== */}
      <section className="py-6 sm:py-13">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Section Heading */}
          <div className="mb-5 md:mb-12 flex flex-col justify-between gap-3 md:gap-6 md:flex-row md:items-end">

            <div>

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1261A0]">
                Explore Our Range
              </span>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Our Machinery
              </h2>

            </div>

            <p className="max-w-md text-sm md:leading-6 text-gray-500">
              Discover dependable machinery solutions designed for plastic
              recycling, processing and industrial production.
            </p>

          </div>


          {/* Product Grid */}
          <div className="grid gap-4 md:gap-6 md:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="pb-10 sm:pb-14 ">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="relative overflow-hidden rounded-[30px] bg-[#0d2461] px-7 py-7 sm:px-10 md:px-14 md:py-14">

            {/* Decorative circles */}
            <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-14 h-48 w-48 rounded-full border border-white/10" />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

              <div className="max-w-3xl">

                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                  Need a Custom Solution?
                </span>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Let's find the right machinery for your production.
                </h2>

                <p className="mt-4 max-w-xl text-sm md:leading-6 text-white/65">
                  Tell us about your application, material and production
                  requirements. Our team can help you identify a suitable
                  machinery solution.
                </p>

              </div>


              <button
                onClick={() => setIsPopupOpen(true)}
                className="group flex w-fit shrink-0 items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0d2461] transition hover:-translate-y-1 hover:shadow-xl"
              >
                Get a Quote

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

            </div>

          </div>

        </div>
        <PopupForm
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
        />
      </section>

    </main>
  );
}


/* =========================================================
   PRODUCT CARD
========================================================= */

function ProductCard({ product }) {
  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-gray-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#1261A0]/20 hover:shadow-[0_25px_60px_rgba(7,91,150,0.12)]">

      {/* IMAGE */}
      <div className="relative h-[350px] overflow-hidden bg-[#fff]">

        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          height={100}
          width={100}
          unoptimized
          className="object-contain h-full w-full transition duration-700 group-hover:scale-105"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />



      </div>


      {/* CONTENT */}
      <div className="p-4 md:p-6">

        <div className="flex items-start justify-between gap-4">

          <h3 className="max-w-[290px] text-xl font-semibold leading-tight tracking-tight text-[#111]">
            {product.name}
          </h3>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5FC] text-[#0d2461] transition duration-300 group-hover:bg-[#0d2461] group-hover:text-white">
            <Settings2 size={16} />
          </div>

        </div>








        {/* View Product */}
        <a
          href={`/products/${product.slug
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "")}`}
          className="group/button mt-2 md:mt-7 flex items-center justify-between border-t border-gray-100 pt-3 md:pt-5"
        >

          <span className="text-sm font-semibold text-[#0d2461]">
            View Product
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0d2461]/20 text-[#0d2461] transition-all duration-300 group-hover/button:bg-[#0d2461] group-hover/button:text-white">

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
            />

          </span>

        </a>

      </div>

    </article>
  );
}


/* =========================================================
   HERO STAT
========================================================= */


function HeroStat({ number, label }) {
  return (
    <div className="group relative isolate px-2 py-3 md:py-5 first:pl-0">

      {/* 3D Card */}
      <div
        className="
          relative overflow-hidden rounded-xl
          border border-white/10
          bg-gradient-to-br from-white/[0.12] via-white/[0.05] to-white/[0.01]
          p-3
          md:px-5 md:py-5
          shadow-[0_12px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.15)]
          backdrop-blur-md
          transition-all duration-500 ease-out
          group-hover:-translate-y-2
          group-hover:border-[#00356B]/50
          group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.35),0_0_25px_rgba(143,207,104,0.12)]
        "
      >

        {/* Top Shine */}
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        {/* Glow */}
        <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-[#8fcf68]/10 blur-2xl transition-all duration-500 group-hover:bg-[#8fcf68]/25" />

        {/* Number */}
        <div className="relative text-3xl font-black tracking-tight text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.4)] transition-all duration-500 group-hover:scale-105 group-hover:text-[#ba8e32]">
          {number}
        </div>

        {/* Label */}
        <div className="relative mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 group-hover:text-white/80">
          {label}
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#00356B] to-transparent transition-all duration-500 group-hover:w-full" />

      </div>
    </div>
  );
}
