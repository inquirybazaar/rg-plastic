"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FileDown, Send } from "lucide-react";
import PopupForm from "@/compoents/PopupForm";

/* Palette: ink #0B2233 · steel #EDF1F4 · paper #FFFFFF · brand #0878D1 · signal #F2A81D */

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

const sections = [
  ["overview", "Overview"],
  ["features", "Features"],
  ["specs", "Specifications"],
  ["applications", "Applications"],
  ["enquiry", "Get a quote"],
];

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878D1] focus-visible:ring-offset-2";

function Heading({ title, intro, light }) {
  return (
    <div className="max-w-2xl">
      <h2
        className={`text-4xl font-bold leading-none tracking-tight sm:text-5xl ${light ? "text-white" : "text-[#0B2233]"
          }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-3 md:mt-4 text-[15px] md:leading-7 ${light ? "text-white/70" : "text-slate-600"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export default function SingleProduct({ product }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [active, setActive] = useState(0);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const options = [...new Set([...productList, product.name].filter(Boolean))];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const form = e.currentTarget;
    const fields = new FormData(form);
    const get = (key) => String(fields.get(key) || "").trim();
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post("https://brandbnalo.com/api/form/add", {
        platform: window.location.hostname + window.location.pathname || "Dharam Engg Works Product Form",
       platformEmail: "manishkumarstudent87@gmail.com",
        supplierToken: "N/A",
        name: get("name"), phone: get("phone"), email: get("email") || "N/A",
        place: "N/A", product: get("product"), message: get("message") || "N/A",
      });
      if (data?.success) {
        form.reset();
        setSent(true);
      } else setError(data?.message || "Submission failed. Please try again.");
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
    } finally { setLoading(false); }
  };
  const current = product.images[active];

  return (
    <main className={"scroll-smooth mt-15 bg-white text-[#0B2233]"}>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-slate-200 bg-[#EDF1F4] pt-10"
      >
        <ol className="mx-auto mt-2 md:mt-5 flex max-w-[1360px] flex-wrap items-center gap-2 px-5 py-3.5 text-[13px] text-slate-600 sm:px-8 lg:px-8">
          {[
            ["Home", "/"],
            ["Products", "/products"],
            [`${product.name}`, `/products/${product.slug}`],
          ].map(([label, href], index) => (
            <li key={href} className="flex items-center gap-2">
              {index > 0 && <span>/</span>}

              <Link
                href={href}
                className={`rounded hover:text-[#0878D1] ${focus}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      {/* Hero */}
      {/* Hero */}
    
<section className="bg-[#EDF1F4]">
  <div className="mx-auto grid max-w-[1440px] gap-3 px-3 pb-7 pt-2 sm:px-8 md:grid-cols-2 md:gap-12 md:px-8 md:pb-11 md:pt-5">

    {/* Gallery */}
    <div className="flex min-w-0 flex-col gap-2 md:gap-4">

      {/* Main Image */}
    <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-slate-200 bg-white sm:h-[400px] lg:h-[500px]">
  <Image
    key={current.src}
    src={current.src}
    alt={current.alt || product.name}
    fill
   
    priority
    sizes="(max-width: 768px) 100vw, 50vw"
    className="object-contain p-5 sm:p-8 lg:p-10"
  />

  <span className="absolute bottom-3 left-3 rounded bg-[#0B2233] px-3 py-1.5 text-xs font-medium text-white">
    {current.label}
  </span>
</div>

      {/* Thumbnail Gallery Below */}
     <div className="flex gap-3 overflow-x-auto pb-2">
  {product.images?.map((img, i) => (
    <button
      key={`${img.src}-${i}`}
      type="button"
      onClick={() => setActive(i)}
      aria-label={`Show ${img.label || `Image ${i + 1}`}`}
      aria-pressed={active === i}
      className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 bg-white p-2 transition-all duration-300 ${focus} ${
        active === i
          ? "border-[#0d2461]"
          : "border-slate-200 hover:border-[#0d2461]"
      }`}
    >
      <Image
        src={img.src}
        alt={img.alt || product.name}
        width={96}
        height={96}
   
        className="h-full w-full object-contain"
      />
    </button>
  ))}
</div>
    </div>

    {/* Product Information */}
    <div className="flex flex-col justify-start">
      <h1 className="mt-3 text-3xl font-extrabold leading-[.95] tracking-tight sm:text-6xl">
        {product.name}
      </h1>

      <p className="mt-4 md:mt-6 max-w-xl text-base md:leading-7 text-slate-700">
        {product.description}
      </p>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <button
          onClick={() => setIsPopupOpen(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#0d2461] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c79639] ${focus}`}
        >
          <Send size={15} />
          Get a quote
        </button>

        <Link
          href="https://wa.me/919999946284"
          className={`inline-flex items-center justify-center gap-2 rounded-lg bg-green-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-600 ${focus}`}
        >
          <FaWhatsapp size={15} />
          WhatsApp Now
        </Link>

        <a
          href="/dharam-eng-catelog.pdf"
          download="Dharam-Engg-Work-Brochure.pdf"
          className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B2233] px-4 py-2.5 text-sm font-semibold text-[#0B2233] transition hover:bg-[#0d2461] hover:text-white ${focus}`}
        >
          <FileDown size={15} />
          Download brochure
        </a>
      </div>
    </div>

  </div>
</section>


      {/* Section nav */}
      <div className="sticky top-29 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav
          aria-label="Product sections"
          className="mx-auto flex max-w-[1360px] gap-1 overflow-x-auto px-5 sm:px-8 lg:px-8"
        >
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`shrink-0 border-b-2 border-transparent px-4 py-3.5 text-sm font-medium text-slate-600 transition hover:border-[#0878D1] hover:text-[#0B2233] ${focus}`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>

      {/* Overview */}
      <section id="overview" className="scroll-mt-14">
        <div className="mx-auto grid max-w-[1360px] gap-5 md:gap-10 px-5 py-6 sm:px-8 md:grid-cols-2 md:py-13 ">
          <Heading title="Reliable power for demanding sites" />
          <div className="space-y-4 text-[15px] leading-7 text-slate-700">
            <p>{product.overview}</p>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="scroll-mt-14 bg-[#EDF1F4]">
        <div className="mx-auto grid max-w-[1360px] gap-5 px-5 py-6  md:px-1 md:py-13 lg:grid-cols-[1.4fr_.6fr] md:gap-5">
          {/* Specifications */}
          <div className="min-w-0">
            <Heading title="Technical specifications" />


            {/* Product Specifications */}

            {(product.modelSpecifications?.length > 0 ||
              product.specifications?.length > 0) && (
                <div className="mt-5 md:mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white">

                  {/* Dynamic Model Specifications Table */}
                  {product.modelSpecifications?.length > 0 ? (
                    <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
                      <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            {Object.keys(product.modelSpecifications[0]).map((key) => (
                              <th
                                key={key}
                                className=" px-3 py-4 font-semibold text-slate-800"
                              >
                                {product.modelSpecificationHeadings?.[key] ??
                                  key
                                    .replace(/([A-Z])/g, " $1")
                                    .replace(/^./, (char) => char.toUpperCase())}
                              </th>
                            ))}
                          </tr>
                        </thead>

                        <tbody>
                          {product.modelSpecifications.map((item, index) => (
                            <tr
                              key={item.specification ?? item.model ?? index}
                              className={`border-t border-slate-200 ${index % 2 === 1 ? "bg-slate-50" : "bg-white"
                                }`}
                            >
                              {Object.keys(product.modelSpecifications[0]).map((key) => (
                                <td
                                  key={key}
                                  className=" px-3 py-4 text-slate-600"
                                >
                                  {item[key] ?? "—"}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (

                    /* Custom Heading and Value Specifications */
                    <div className="divide-y divide-slate-200">
                      {product.specifications.map((item, index) => (
                        <div
                          key={item.heading ?? index}
                          className={`grid grid-cols-2 gap-4 px-5 py-4 text-sm ${index % 2 === 0 ? "bg-white" : "bg-slate-50"
                            }`}
                        >
                          <div className="font-medium text-slate-500">
                            {item.heading}
                          </div>

                          <div className="font-semibold text-slate-800">
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}


          </div>

          {/* Sticky Right Side */}
          <aside className="self-start md:sticky md:top-35 rounded-xl bg-white p-6">
            <h3 className="text-2xl font-bold">Need the full datasheet?</h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Download dimensions, fuel consumption at load and electrical
              details.
            </p>


            <a
              href="/dharam-eng-catelog.pdf"
              download="Dharam-Engg-Work-Brochure.pdf"
              className={`mt-5 flex w-full items-center justify-center rounded-lg bg-[#0B2233] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0d2461] ${focus}`}
            >
              Download brochure
            </a>

            <p className="mt-6 text-xs font-semibold text-slate-500">
              Certifications
            </p>

            <div className="mt-2 flex flex-wrap gap-2">
              {["CE", "ISO", "CPCB"].map((c) => (
                <span
                  key={c}
                  className="rounded border border-slate-300 px-3 py-1.5 text-sm font-bold"
                >
                  {c}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-14 bg-[#0B2233]">
        <div className="mx-auto max-w-[1360px] px-5 py-6 sm:px-8 md:px-1 md:py-13">
          <Heading light title="Features" />
          <div className="mt-6 md:mt-12 grid gap-x-10 gap-y-5 md:gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((item) => (
              <div key={item} className="border-t-2 border-[#F2A81D] pt-2 md:pt-5">
                <h3 className={`text-2xl font-bold text-white`}>
                  {item.title}
                </h3>
                <p className="mt-1 md:mt-2 text-[15px] md:leading-7 text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}

      <section id="applications" className="scroll-mt-14">
        <div className="mx-auto max-w-[1360px] px-5 py-6  md:px-1 md:py-13">
          <Heading
            title="Where it works"
            intro="From the factory floor to the server room, one generator size covers many jobs."
          />

          <div className="mt-6 md:mt-8 grid gap-5  md:gap-2 sm:grid-cols-2 lg:grid-cols-6">
            {product.applications.map((a, index) => (
              <div
                key={a.title}
                className="group rounded-xl border border-slate-200 bg-white p-4 md:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0878D1] hover:shadow-lg"
              >
                <div className="mb-3 md:mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#0d2461] text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3 className="text-xl font-bold text-[#0B2233]">{a.title}</h3>

                <p className="mt-1 md:mt-2 text-sm leading-6 text-slate-600">
                  {a.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="scroll-mt-14 bg-[#0d2461]">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-4 py-6 lg:grid-cols-[.8fr_1.2fr] md:gap-10 md:px-1 md:py-13">
          <div className="text-white">
            <h2 className={`text-3xl font-bold leading-none sm:text-5xl`}>
              Tell us your power need.
              <br /> We will send a quote.
            </h2>
            <p className="mt-5 max-w-md text-[15px] md:leading-7 text-white/85">
              Share your load and site details. Our team will confirm the right
              configuration, price and delivery time.
            </p>
            <ul className="mt-5 md:mt-8 space-y-3 text-sm font-medium">
              {[
                "Help choosing the right size",
                "Custom canopy and panel options",
                "Installation and after-sales service",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F2A81D] text-xs font-bold text-[#0B2233]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-white p-6 text-[#0B2233] sm:p-8"
          >
            {sent ? (
              <div role="status" className="py-12 text-center">
                <div className={`text-3xl font-bold`}>Enquiry sent</div>
                <p className="mt-2 text-sm text-slate-600">
                  Our team will contact you shortly with your quote.
                </p>
                <button type="button" onClick={() => setSent(false)} className="mt-5 text-sm font-semibold text-[#0878D1]">Send another enquiry</button>
              </div>
            ) : (
              <>
                <div className="grid gap-3 md:gap-4 sm:grid-cols-2">
                  <Field label="Your name" name="name" required placeholder="Name" />
                  <label className="block min-w-0 text-sm font-medium">
                    Product <span className="text-[#0878D1]">*</span>
                    <select key={product.slug || product.name} name="product" defaultValue={product.name || ""} required disabled={loading} className={`mt-1.5 w-full min-w-0 truncate rounded-lg border border-slate-300 px-4 py-3 text-sm ${focus}`}>
                      <option value="" disabled>Select a product</option>
                      {options.map((name) => <option key={name} value={name}>{name}</option>)}
                      <option value="Other">Other</option>
                    </select>
                  </label>
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                  />
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91"
                  />
                </div>
                <label className="mt-4 block text-sm font-medium">
                  Message
                  <textarea
                    name="message"
                    rows={2}
                    placeholder="Load, run hours, location, any special needs"
                    className={`mt-1.5 w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm placeholder:text-slate-400 ${focus}`}
                  />
                </label>
                {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button
                  disabled={loading}
                  type="submit"
                  className={`mt-5 w-full rounded-lg bg-[#0B2233] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0878D1] sm:w-auto ${focus}`}
                >
                  {loading ? "Submitting..." : "Send enquiry"}
                </button>
              </>
            )}
          </form>
        </div>
      </section>
      {isPopupOpen && <PopupForm
        key={product.slug || product.name}
        isOpen={isPopupOpen}
        selectedProduct={product.name}
        onClose={() => setIsPopupOpen(false)}
      />}
    </main>
  );
}

function Field({ label, name, type = "text", placeholder, required }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      {required && <span className="text-[#0878D1]"> *</span>}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={`mt-1.5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm placeholder:text-slate-400 ${focus}`}
      />
    </label>
  );
}
