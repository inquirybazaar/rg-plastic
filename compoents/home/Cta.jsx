"use client";

import { useState } from "react";
import axios from "axios";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiPhoneCall,
  FiMail,
  FiMessageCircle,
  FiShield,
  FiCheckCircle,
  FiArrowRight,
  FiSend,
  FiFileText,
  FiLoader,
  FiAlertCircle,
} from "react-icons/fi";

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
  "HM Mini Machine",
];

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  product: "",
  message: "",
};

export default function Cta() {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
    if (success) setSuccess(false);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const websiteUrl =
        window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl || "Dharam Engg Works CTA Form",
        platformEmail: "info@dharamenggwork.com",
        supplierToken: "N/A",

        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || "N/A",
        place: "N/A",
        product: formData.product,
        message: formData.message.trim() || "N/A",
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload
      );

      if (data?.success) {
        setSuccess(true);

        // Reset form after successful submission
        setFormData(initialFormData);
      } else {
        setError(
          data?.message || "Submission failed. Please try again."
        );
      }
    } catch (err) {
      console.error("Form submission error:", err);

      setError(
        err?.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "h-10 md:h-12 w-full min-w-0 rounded-xl border border-[#dde5e2] bg-[#f8faf9] px-4 text-[13px] text-[#25312f] outline-none transition-all duration-300 placeholder:text-[#a1aaa7] focus:border-[#0d2461]/40 focus:bg-white focus:ring-4 focus:ring-[#0d2461]/[0.07] disabled:cursor-not-allowed disabled:opacity-60";

  const labelClasses =
    "mb-1 md:mb-1.5 block text-[11px] font-bold text-[#34403d]";

  return (
    <section
      id="contact-quote-section"
      className="relative overflow-hidden bg-[#f4f8f7] py-6 sm:py-16"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#008f82]/[0.05] blur-3xl" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#008f82]/[0.04] blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(#162321 1px, transparent 1px), linear-gradient(90deg, #162321 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Main Card */}
        <div className="overflow-hidden rounded-[28px] border border-[#e1e9e6] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
          <div className="grid lg:grid-cols-12">

            {/* ==============================
                LEFT PANEL
            ============================== */}
            <div className="relative overflow-hidden bg-[#0d2461] p-7 text-white sm:p-7 lg:col-span-5">

              {/* Decorative Circles */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[50px] border-white/[0.05]" />

              <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full border-[50px] border-white/[0.04]" />

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-white backdrop-blur-sm sm:text-[10px]">
                    <FiFileText className="text-[14px]" />
                    Fast Technical Quotation
                  </div>

                  {/* Heading */}
                  <h2 className="mt-4 max-w-md text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[38px] md:mt-7">
                    Looking for the Right Plastic Processing
                    <span className="block text-white">
                      or Recycling Machinery?
                    </span>
                  </h2>

                  {/* Description */}
                  <p className="mt-3 max-w-lg text-[13px] text-white/75 sm:text-[13px] md:mt-5">
                    Tell us about your production requirements.
                    Dharam Engg. Works offers reliable machinery
                    for plastics processing and recycling, including
                    equipment for granulate production, extrusion
                    lines for HDPE, PVC, and LDPE pipes, and
                    recycling systems. Benefit from durable,
                    efficient, and robustly engineered technical
                    solutions tailored to the needs of your business.
                  </p>

                  {/* Contact Options */}
                  <div className="mt-4 space-y-3 md:mt-8">

                    {/* Phone */}
                    <a
                      href="tel:+919999946284"
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.08] p-2 transition-all duration-300 hover:bg-white/[0.13] md:p-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <FiPhoneCall className="text-[17px] text-[#c9f1e8] transition-transform duration-300 group-hover:rotate-12" />
                      </div>

                      <div>
                        <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">
                          Direct Sales Desk
                        </div>

                        <div className="mt-0.5 text-[14px] font-bold">
                          +91 99999 46284
                        </div>
                      </div>
                    </a>

                    {/* Email */}
                    <a
                      href="mailto:info@dharamenggwork.com"
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.08] p-3.5 transition-all duration-300 hover:bg-white/[0.13]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <FiMail className="text-[17px] text-[#c9f1e8]" />
                      </div>

                      <div className="min-w-0">
                        <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">
                          Official RFQ Email
                        </div>

                        <div className="mt-0.5 truncate text-[13px] font-bold sm:text-[14px]">
                          info@dharamenggwork.com
                        </div>
                      </div>
                    </a>

                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/919999946284"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.08] p-3.5 transition-all duration-300 hover:bg-white/[0.13]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        <FiMessageCircle className="text-[17px] text-[#c9f1e8]" />
                      </div>

                      <div>
                        <div className="text-[9px] font-semibold uppercase tracking-[0.1em] text-white/50">
                          WhatsApp Business Desk
                        </div>

                        <div className="mt-0.5 text-[14px] font-bold">
                          +91 99999 46284
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ==============================
                RIGHT FORM
            ============================== */}
            <div className="min-w-0 p-6 sm:p-8 lg:col-span-7">

              {/* Form Heading */}
              <div className="mb-3 md:mb-7">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#093372]">
                  <span className="h-px w-6 bg-[#093372]" />
                  Factory Direct Enquiry
                </div>

                <h3 className="mt-0 text-[27px] font-extrabold tracking-[-0.025em] text-[#182522] sm:text-[32px] md:mt-3">
                  Request a Quote
                </h3>

                <p className="mt-0 max-w-xl text-[13px] text-[#7a8582] md:mt-2 md:leading-6">
                  Tell us what you need and our team will get back
                  to you shortly.
                </p>
              </div>

              {/* Enquiry Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-2 md:space-y-5"
              >
                {/* Name + Email */}
                <div className="grid gap-2 sm:grid-cols-2 md:gap-5">

                  {/* Name */}
                  <div className="min-w-0">
                    <label
                      htmlFor="cta-name"
                      className={labelClasses}
                    >
                      Name{" "}
                      <span className="text-[#0d2461]">*</span>
                    </label>

                    <input
                      id="cta-name"
                      type="text"
                      name="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      className={inputClasses}
                      disabled={loading}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="min-w-0">
                    <label
                      htmlFor="cta-email"
                      className={labelClasses}
                    >
                      Email{" "}
                      <span className="text-[#0d2461]">*</span>
                    </label>

                    <input
                      id="cta-email"
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      className={inputClasses}
                      disabled={loading}
                      required
                    />
                  </div>
                </div>

                {/* Phone + Product */}
                <div className="grid gap-2 sm:grid-cols-2 md:gap-5">

                  {/* Phone */}
                  <div className="min-w-0">
                    <label
                      htmlFor="cta-phone"
                      className={labelClasses}
                    >
                      Phone{" "}
                      <span className="text-[#0d2461]">*</span>
                    </label>

                    <input
                      id="cta-phone"
                      type="tel"
                      name="phone"
                      maxLength={10}
                      minLength={10}
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      className={inputClasses}
                      disabled={loading}
                      required
                    />
                  </div>

                  {/* Product Dropdown */}
                  <div className="min-w-0">
                    <label
                      htmlFor="cta-product"
                      className={labelClasses}
                    >
                      Product{" "}
                      <span className="text-[#0d2461]">*</span>
                    </label>

                    <select
                      id="cta-product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`${inputClasses} cursor-pointer truncate`}
                      disabled={loading}
                      required
                    >
                      <option value="" disabled>
                        Select Product
                      </option>

                      {productList.map((product) => (
                        <option
                          key={product}
                          value={product}
                        >
                          {product}
                        </option>
                      ))}

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="cta-message"
                    className={labelClasses}
                  >
                    Message
                  </label>

                  <textarea
                    id="cta-message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full resize-none rounded-xl border border-[#dde5e2] bg-[#f8faf9] px-4 py-3 text-[13px] text-[#25312f] outline-none transition-all duration-300 placeholder:text-[#a1aaa7] focus:border-[#0d2461]/40 focus:bg-white focus:ring-4 focus:ring-[#008f82]/[0.07] disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row">

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#093372] px-5 text-[13px] font-bold text-white shadow-[0_7px_18px_rgba(0,143,130,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#bb8e2e] hover:shadow-[0_10px_24px_rgba(0,143,130,0.23)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-[#093372] sm:w-auto md:h-12"
                  >
                    {loading ? (
                      <>
                        <FiLoader className="animate-spin text-[18px]" />

                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="text-[16px] transition-transform duration-300 group-hover:translate-x-0.5" />

                        <span>Send Enquiry</span>

                        <FiArrowRight className="text-[15px] transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  {/* WhatsApp Button */}
                  <a
                    href="https://wa.me/919999946284"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#25D366]/20 bg-[#093372]/[0.07] px-5 text-[13px] font-bold text-[#093372] transition-all duration-300 hover:bg-[#25D366]/[0.12] sm:w-auto md:h-12"
                  >
                    <FaWhatsapp size={23} />

                    WhatsApp Chat
                  </a>
                </div>

                {/* Success Message */}
                {success && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-emerald-800"
                  >
                    <FiCheckCircle className="mt-0.5 shrink-0 text-[19px] text-emerald-600" />

                    <div>
                      <div className="text-[12px] font-bold">
                        Enquiry submitted successfully
                      </div>

                      <p className="mt-1 text-[11px] leading-5 text-emerald-700">
                        Thank you. Our team will contact you shortly.
                      </p>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800"
                  >
                    <FiAlertCircle className="mt-0.5 shrink-0 text-[19px] text-red-600" />

                    <div>
                      <div className="text-[12px] font-bold">
                        Submission Failed
                      </div>

                      <p className="mt-1 text-[11px] leading-5 text-red-700">
                        {error}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom Note */}
                <div className="flex items-center justify-between border-t border-[#edf1ef] pt-4 text-[10px] text-[#8b9592]">
                  <span>
                    Fields marked with * are required.
                  </span>

                  <div className="flex items-center gap-1.5">
                    <FiShield className="text-[13px] text-[#093372]" />

                    Secure enquiry
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}