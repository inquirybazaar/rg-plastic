"use client";

import { useState, useRef } from "react";
import axios from "axios";
import { Loader2, AlertCircle, ArrowRight, Mail, Phone, MapPin, Clock3, Factory, CheckCircle2 } from "lucide-react";


const productList = [
  "Vented Extruder Granule Machine",
  "Two Stage Granule Machine",
  "Granule Machine for Thermocol & EPS Recycling",
  "Mixture Machine",
  "Agglomerator Machine",
  "Hydro Machine",
  "Monolayer HDPE / LDPE / LLDPE Film Machine",
  "ABA Film Machine",
  "Cast Washing Machine",
  "Grinder Machine / Plastic Crusher",
  "Plastic Washing Line & Drying Unit",
  "Dust Separator Machine",
  "PVC Pipe Machine",
  "PVC Garden Pipe Machine",
  "D2 Grinder Machine",
  "HDPE Pipe Machine",
  "Agriculture Pipe Machine",
  "PVC Suction Hose Pipe Plant Without Mixture",
  "Braided Pipe Machine",
  "T Die Sheet Line Machine",
  "Tarpaulin Machine",
  "Twin Screw Pipe Machine",
  "Sutli Machine",
  "Box Strapping Machine Plant",
  "Hot and Cold Mixture Machine",
  "LDPE Film Machine",
  "HM Mini Machine"
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return;
    const form = e.currentTarget;
    const fields = new FormData(form);
    const get = (key) => String(fields.get(key) || "").trim();
    if (!["name", "phone", "email", "product", "message"].every(get)) {
      setSuccess(false);
      setError("Please complete all required fields.");
      return;
    }
    submitting.current = true;
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const websiteUrl = window.location.hostname + window.location.pathname;
      const payload = {
        platform: websiteUrl || "Dharam Engg Works Contact Form",
        platformEmail: "info@dharamenggwork.com",
        supplierToken: "N/A",
        name: get("name"),
        phone: get("phone"),
        email: get("email") || "N/A",
        place: "N/A",
        product: get("product"),
        message: get("message") || "N/A",
      };
      const { data } = await axios.post("https://brandbnalo.com/api/form/add", payload);
      if (data?.success) {
        form.reset();
        setSuccess(true);
      } else {
        setError(data?.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <main className="bg-white text-[#111]">
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative min-h-[320px] md:min-h-[520px] overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/contact-hero.jpg')",
          }}
        />

        {/* Dark Blue Overlay */}
        <div className="absolute inset-0 bg-[#0d2461]/95" />

        {/* Subtle Grid */}

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-[520px] items-center justify-center px-5 text-center">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#fff]" />
              Get In Touch
            </div>

            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl ">
              Let's Build
              <br />
              <span className="text-[#fff]">Something Better.</span>
            </h1>

            <p className="mx-auto mt-4 md:mt-7 max-w-2xl text-sm md:leading-7 text-white/75 sm:text-base">
              Have a machinery requirement, product enquiry or technical
              question? Our team is ready to understand your needs and help you
              find the right plastic processing solution.
            </p>
          </div>
        </div>

        {/* Bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* =====================================================
          CONTACT FORM
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#f4f8fb] py-6 sm:py-13">
        {" "}
        {/* ===================================================== BACKGROUND DECORATION ===================================================== */}{" "}
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#1261A0]/5 blur-3xl" />{" "}
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#1261A0]/5 blur-3xl" />{" "}
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {" "}
          {/* ===================================================== TOP HEADING ===================================================== */}{" "}
          <div className="mb-7 md:mb-14 max-w-5xl sm:mb-16">
            {" "}
            <div className="mb-5 flex items-center gap-3">
              {" "}
              <span className="h-px w-9 bg-[#0d2461]" />{" "}
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0d2461]">
                {" "}
                Get In Touch{" "}
              </span>{" "}
            </div>{" "}
            <h2 className="text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#111] sm:text-5xl ">
              {" "}
              Looking for reliable plastic processing 
 <br />{" "}
              <span className="text-[#0d2461]">and recycling machinery?</span>{" "}
            </h2>{" "}
            <p className="mt-3 md:mt-6 max-w-2xl text-[15px] md:leading-7 text-gray-600 sm:text-base">
              {" "}
               We deliver quality-engineered solutions designed to improve productivity, ensure consistent performance and support your business growth.{" "}
            </p>{" "}
          </div>{" "}
          {/* ===================================================== MAIN CONTACT GRID ===================================================== */}{" "}
          <div className="grid overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)] lg:grid-cols-[0.8fr_1.2fr]">
            {" "}
            {/* ================================================= LEFT CONTACT PANEL ================================================= */}{" "}
            <div className="relative overflow-hidden bg-[#0d2461] p-4 text-white sm:p-10 lg:p-12">
              {" "}
              {/* Decorative grid */}{" "}
              <div
                className="pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
                  backgroundSize: "12px 12px",
                  maskImage:
                    "linear-gradient(to bottom left, black, transparent)",
                }}
              />{" "}
              {/* Circle */}{" "}
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10" />{" "}
              <div className="relative z-10">
                {" "}
                {/* Label */}{" "}
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  {" "}
                  Talk To Our Team{" "}
                </span>{" "}
                <h3 className="mt-3 md:mt-5 max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
                  {" "}
                  Have a project <br /> in mind?{" "}
                </h3>{" "}
                <p className="mt-3 md:mt-5 max-w-sm text-sm md:leading-6 text-white/70">
                  {" "}
                  From individual machines to complete plastic processing
                  requirements, we can help you find a practical solution.{" "}
                </p>{" "}
                {/* Contact Items */}{" "}
                <div className="mt-5 md:mt-10 space-y-3 md:space-y-5">
                  {" "}
                  {/* Email */}{" "}
                  <a
                    href="mailto:info@dharamenggwork.com"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-3 md:p-4 transition hover:bg-white/10"
                  >
                    {" "}
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      {" "}
                      <Mail size={18} />{" "}
                    </span>{" "}
                    <span>
                      {" "}
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                        {" "}
                        Email{" "}
                      </span>{" "}
                      <span className="mt-1 block text-sm font-medium">
                        {" "}
                        info@dharamenggwork.com{" "}
                      </span>{" "}
                    </span>{" "}
                  </a>{" "}
                  {/* Phone */}{" "}
                  <a
                    href="tel:+919999946284"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06]  p-3 md:p-4 transition hover:bg-white/10"
                  >
                    {" "}
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      {" "}
                      <Phone size={18} />{" "}
                    </span>{" "}
                    <span>
                      {" "}
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                        {" "}
                        Call Us{" "}
                      </span>{" "}
                      <span className="mt-1 block text-sm font-medium">
                        {" "}
                        +91 99999 46284{" "}
                      </span>{" "}
                    </span>{" "}
                  </a>{" "}
                  {/* Location */}{" "}
                  <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06]  p-3 md:p-4">
                    {" "}
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      {" "}
                      <MapPin size={18} />{" "}
                    </span>{" "}
                    <span>
                      {" "}
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-white/50">
                        {" "}
                        Location{" "}
                      </span>{" "}
                      <span className="mt-1 block text-sm font-medium">
                        {" "}
                        Bawana Industrial Area{" "}
                      </span>{" "}
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                {/* Bottom Trust */}{" "}
                {/* <div className="mt-10 border-t border-white/10 pt-7">
                  {" "}
                  <p className="text-xs text-white/50">
                    {" "}
                    Why work with us?{" "}
                  </p>{" "}
                  <div className="mt-4 space-y-3">
                    {" "}
                    {[
                      "Industry-focused machinery solutions",
                      "Quality-driven engineering",
                      "Responsive customer support",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 text-xs text-white/80"
                      >
                        {" "}
                        <CheckCircle2
                          size={15}
                          className="text-white/70"
                        />{" "}
                        {item}{" "}
                      </div>
                    ))}{" "}
                  </div>{" "}
                </div>{" "} */}
              </div>{" "}
            </div>{" "}
            {/* ================================================= RIGHT FORM ================================================= */}{" "}
            <div className="p-5 sm:p-10 lg:p-12">
              {" "}
              {/* Form Heading */}{" "}
              <div className="mb-4 md:mb-9 flex items-start justify-between gap-3">
                {" "}
                <div>
                  {" "}
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0d2461]">
                    {" "}
                    Enquiry Form{" "}
                  </span>{" "}
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight text-[#111] sm:text-3xl">
                    {" "}
                    Tell us what you need{" "}
                  </h3>{" "}
                  <p className="mt-2 text-sm text-gray-500">
                    {" "}
                    Fill in your details and we&apos;ll contact you
                    shortly.{" "}
                  </p>{" "}
                </div>{" "}
                {/* Number */}{" "}
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0d2461] text-sm font-semibold text-[#fff] sm:flex">
                  {" "}
                  01{" "}
                </div>{" "}
              </div>{" "}
              <form onSubmit={handleSubmit} onChange={() => { setError(""); setSuccess(false); }} className="space-y-4 md:space-y-7">
                {" "}
                {/* ================================================= NAME + PHONE ================================================= */}{" "}
                <div className="grid gap-4 md:gap-7 sm:grid-cols-2">
                  {" "}
                  <div className="group">
                    {" "}
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      {" "}
                      Full Name *{" "}
                    </label>{" "}
                    <input
                      type="text"
                      name="name"
                      required
                      disabled={loading}
                      placeholder="Your name"
                      className="h-9 md:h-10 w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 text-sm text-gray-900 outline-none transition focus:border-[#1261A0] focus:bg-white focus:ring-4 focus:ring-[#1261A0]/5"
                    />{" "}
                  </div>{" "}
                  <div className="group">
                    {" "}
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      {" "}
                      Phone Number *{" "}
                    </label>{" "}
                    <input
                      type="tel"
                      name="phone"
                      minLength={10}
                      maxLength={10}
                      required
                      disabled={loading}
                      placeholder="+91 9876543210"
                      className="h-9 md:h-10 w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 text-sm text-gray-900 outline-none transition focus:border-[#1261A0] focus:bg-white focus:ring-4 focus:ring-[#1261A0]/5"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                {/* ================================================= EMAIL + PRODUCT ================================================= */}{" "}
                <div className="grid gap-4  md:gap-7 sm:grid-cols-2">
                  {" "}
                  <div>
                    {" "}
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      {" "}
                      Email Address *{" "}
                    </label>{" "}
                    <input
                      type="email"
                      name="email"
                      required
                      disabled={loading}
                      placeholder="you@example.com"
                      className="h-9 md:h-10 w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 text-sm text-gray-900 outline-none transition focus:border-[#1261A0] focus:bg-white focus:ring-4 focus:ring-[#1261A0]/5"
                    />{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                      {" "}
                      Product / Machine *{" "}
                    </label>{" "}
                    <select
                      name="product"
                      required
                      disabled={loading}
                      defaultValue=""
                      className="h-9 md:h-10 w-full rounded-xl border border-gray-200 bg-gray-50/60 px-4 text-sm text-gray-500 outline-none transition focus:border-[#1261A0] focus:bg-white focus:ring-4 focus:ring-[#1261A0]/5"
                    >
                      {" "}
                      <option value="" disabled>
                        {" "}
                        Select a product{" "}
                      </option>{" "}
                      {productList.map((product) => (
                        <option key={product} value={product}>{product}</option>
                      ))}
                      <option value="Other">Other</option>
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                {/* ================================================= MESSAGE ================================================= */}{" "}
                <div>
                  {" "}
                  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                    {" "}
                    Your Requirement *{" "}
                  </label>{" "}
                  <textarea
                    name="message"
                    required
                    disabled={loading}
                    rows={4}
                    placeholder="Tell us about your machinery requirement..."
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#1261A0] focus:bg-white focus:ring-4 focus:ring-[#1261A0]/5"
                  />{" "}
                </div>{" "}
                {/* ================================================= BOTTOM CTA ================================================= */}{" "}
                <div className="flex flex-col gap-5 border-t border-gray-200 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  {" "}
                  <p className="max-w-xs text-xs leading-5 text-gray-400">
                    {" "}
                    By submitting this form, you agree to be contacted regarding
                    your enquiry.{" "}
                  </p>{" "}
                  <button
                    type="submit"
                    disabled={loading}
                    className="disabled:opacity-60 disabled:cursor-not-allowed group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#0d2461] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1261A0]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0d2461] hover:shadow-xl hover:shadow-[#0d2461]/25"
                  >
                    {" "}
                    {loading ? "Submitting..." : "Send Enquiry"}{" "}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                      {" "}
                      {loading ? <Loader2 size={15} className="animate-spin" /> : <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />}{" "}
                    </span>{" "}
                  </button>{" "}
                </div>{" "}
                {success && (
                  <div role="status" className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                    <CheckCircle2 className="shrink-0" size={20} />
                    Enquiry submitted successfully. Our team will contact you shortly.
                  </div>
                )}
                {error && (
                  <div role="alert" className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <AlertCircle className="shrink-0" size={20} />
                    {error}
                  </div>
                )}
              </form>{" "}
            </div>{" "}
          </div>{" "}
          {/* ===================================================== BOTTOM NOTE ===================================================== */}{" "}
          <div className="mt-7 flex flex-col gap-3 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            {" "}
            <span>
              {" "}
              Dharam Engg Work — Engineering reliable solutions.{" "}
            </span>{" "}
            <span className="flex items-center gap-2">
              {" "}
              <span className="h-1.5 w-1.5 rounded-full bg-[#0d2461]" /> Our
              team is ready to help{" "}
            </span>{" "}
          </div>{" "}
        </div>{" "}
      </section>

      {/* =====================================================
          CONTACT INFORMATION
      ====================================================== */}
      <section className="border-y border-gray-200 bg-[#f7faff] py-6 sm:py-13">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-5 md:mb-12 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1261A0]">
              Find Us
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Visit Dharam Engg Work
            </h2>
          </div>

          <div className="grid gap-3 md:gap-5 md:grid-cols-3">
            {/* ADDRESS */}
            <div className="rounded-2xl bg-white p-4 md:p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4fb]">
                <MapPin size={19} className="text-[#0d2461]" />
              </div>

              <h3 className="mt-3 md:mt-5 font-semibold">Our Address</h3>

              <a href="https://www.google.com/maps?cid=5419905362238541195&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF" className="mt-2 text-sm md:leading-6 text-gray-500">
                Dharam Engg Work
                <br />
                Plot No 19, Pocket G, DSIIDC Sector-5,
                <br />
                Bawana Industrial Area, North West Delhi
              </a>
            </div>

            {/* PHONE */}
            <div className="rounded-2xl bg-white p-4 md:p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4fb]">
                <Phone size={19} className="text-[#0d2461]" />
              </div>

              <h3 className="mt-3 md:mt-5 font-semibold">Phone & Enquiries</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                <a href="tel:+919999946284">+91 99999 46284</a>
                <br />
                <a href="mailto:info@dharamenggwork.com">
                  info@dharamenggwork.com
                </a>
              </p>
            </div>

            {/* HOURS */}
            <div className="rounded-2xl bg-white p-4 md:p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4fb]">
                <Clock3 size={19} className="text-[#0d2461]" />
              </div>

              <h3 className="mt-3 md:mt-5 font-semibold">Working Hours</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Monday – Saturday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MAP
      ====================================================== */}

      <section className="bg-white py-6 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative h-[400px] overflow-hidden rounded-[28px] border border-gray-200 bg-gray-100 sm:h-[500px]">

            {/* Google Maps */}
            <iframe
              title="Dharam Engg Work Location - Bawana Industrial Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.6581145957807!2d77.16235191116077!3d28.699871980917614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d022340000001%3A0x4b375f3608768d8b!2sDharam%20Engineering%20Works!5e0!3m2!1sen!2sin!4v1794565356163!5m2!1sen!2sin"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Map Label */}

            <div className="absolute right-4 top-4 z-10 max-w-[calc(100%-2rem)] rounded-xl bg-white px-4 py-3 shadow-xl sm:right-7 sm:top-7 sm:px-5 sm:py-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0d2461]">
                  <Factory size={17} className="text-white" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Dharam Engg Work
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Plot No. 19, Pocket G, DSIIDC Sector-5,
                    Bawana Industrial Area, North West Delhi
                  </p>
                </div>
              </div>
            </div>


          </div>
        </div>
      </section>

    </main>
  );
}
