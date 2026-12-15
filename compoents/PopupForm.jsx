"use client";

import { useState, useEffect } from "react";
import axios from "axios";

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

export default function PopupForm({
  isOpen,
  onClose,
  selectedProduct = "",
}) {
  const [formData, setFormData] = useState({
    ...initialFormData,
    product: selectedProduct,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Automatically select current product
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        product: selectedProduct,
      }));
    }
  }, [isOpen, selectedProduct]);

  // Close popup after successful submission
  useEffect(() => {
    if (!success || !isOpen) return;

    const timer = setTimeout(() => {
      setSuccess(false);

      setFormData({
        ...initialFormData,
        product: selectedProduct,
      });

      onClose?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [success, isOpen, selectedProduct, onClose]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || success) return;

    setError("");

    // Validate mobile number
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const websiteUrl =
        window.location.hostname + window.location.pathname;

      const payload = {
        platform: websiteUrl || "Dharam Engg Works Popup Form",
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

  // Close popup
  const close = () => {
    if (!loading && !success) {
      setError("");
      onClose?.();
    }
  };

  if (!isOpen) return null;

  const inputClasses =
    "w-full min-w-0 rounded-lg border border-slate-700 bg-[#111e32] px-4 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClasses =
    "mb-2 block text-sm font-semibold text-slate-200";

  const options = [
    ...new Set(
      [...productList, selectedProduct, "Other"].filter(Boolean)
    ),
  ];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/85 p-3 backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="machinery-popup-title"
        className="relative my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-blue-500/30 bg-[#0b1425] p-6 text-white shadow-2xl shadow-black/50 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={close}
          disabled={loading || success}
          aria-label="Close popup"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-2xl text-slate-300 transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          &times;
        </button>

        {/* Heading */}
        <div className="mb-7 pr-8">
          <span className="mb-4 inline-block rounded border border-blue-500/30 bg-blue-500/10 px-3 py-2 text-[11px] font-extrabold tracking-[0.2em] text-blue-400">
            INDUSTRIAL SOLUTIONS
          </span>

          <h2
            id="machinery-popup-title"
            className="text-3xl font-extrabold leading-tight text-white sm:text-4xl"
          >
            Get a{" "}
            <span className="text-blue-500">Quick Quote</span>
          </h2>

          <p className="mt-3 text-sm leading-5 text-slate-400">
            Tell us your machinery requirements. Our team will
            get back to you shortly.
          </p>
        </div>

        {/* Success Message */}
        {success ? (
          <div
            role="status"
            className="rounded-xl border border-green-500/20 bg-green-500/5 p-10 text-center"
          >
            <h3 className="text-2xl font-bold text-green-400">
              Thank You!
            </h3>

            <p className="mt-3 text-sm text-slate-400">
              Your enquiry has been submitted successfully.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Full Name */}
              <div className="min-w-0">
                <label
                  htmlFor="popup-name"
                  className={labelClasses}
                >
                  Full Name{" "}
                  <span className="text-blue-400">*</span>
                </label>

                <input
                  id="popup-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClasses}
                  autoComplete="name"
                  disabled={loading}
                  required
                />
              </div>

              {/* Email Address */}
              <div className="min-w-0">
                <label
                  htmlFor="popup-email"
                  className={labelClasses}
                >
                  Email Address{" "}
                  <span className="text-blue-400">*</span>
                </label>

                <input
                  id="popup-email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClasses}
                  autoComplete="email"
                  disabled={loading}
                  required
                />
              </div>

              {/* Phone Number */}
              <div className="min-w-0">
                <label
                  htmlFor="popup-phone"
                  className={labelClasses}
                >
                  Phone Number{" "}
                  <span className="text-blue-400">*</span>
                </label>

                <input
                  id="popup-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  minLength={10}
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit mobile number"
                  autoComplete="tel-national"
                  className={inputClasses}
                  disabled={loading}
                  required
                />
              </div>

              {/* Product Dropdown */}
              <div className="min-w-0">
                <label
                  htmlFor="popup-product"
                  className={labelClasses}
                >
                  Machinery / Product{" "}
                  <span className="text-blue-400">*</span>
                </label>

                <select
                  id="popup-product"
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className={`${inputClasses} cursor-pointer truncate [color-scheme:dark]`}
                  disabled={loading}
                  required
                >
                  <option value="" disabled>
                    Select a product
                  </option>

                  {options.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Requirements */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="popup-message"
                  className={labelClasses}
                >
                  Your Requirements{" "}
                  <span className="text-blue-400">*</span>
                </label>

                <textarea
                  id="popup-message"
                  name="message"
                  rows={3}
                  placeholder="Describe your machinery requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClasses} resize-y`}
                  disabled={loading}
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <p
                role="alert"
                className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
              >
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2 font-bold text-white shadow-lg transition hover:from-blue-500 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                  Submitting...
                </>
              ) : (
                <>
                  Submit Enquiry

                  <span aria-hidden="true">&rarr;</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}