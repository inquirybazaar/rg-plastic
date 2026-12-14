"use client";

import Link from "next/link";
import HomeReveal from "./HomeReveal";
import {
  FiMessageSquare,
  FiSettings,
  FiTool,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

const processSteps = [
  {
    number: "01",
    icon: FiMessageSquare,
    title: "Consultation & Machine Requirements",
    description:
      "We understand your processing requirements, material specifications, production capacity, industrial application, and machine expectations to identify a suitable plant processing machinery solution for your business.",
  },
  {
    number: "02",
    icon: FiSettings,
    title: "Engineering & Machine Planning",
    description:
      "Our planning process focuses on machine configuration, technical specifications, and application requirements to develop suitable industrial processing machinery solutions aligned with your production goals.",
  },
  {
    number: "03",
    icon: FiTool,
    title: "Plant Processing Machine Manufacturing & Assembly",
    description:
      "We emphasize quality manufacturing, precision component fitting, and careful machine assembly to deliver plant processing equipment designed for durability, functionality, and reliable industrial operation.",
  },
  {
    number: "04",
    icon: FiCheckCircle,
    title: "Quality Inspection & Machine Delivery",
    description:
      "Before dispatch, machines undergo appropriate quality inspections and functional checks to verify compliance with agreed specifications. Our goal is to deliver dependable plant processing machinery that supports efficient industrial operations.",
  },
];

export default function Work() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-white py-6 text-[#061A2A] sm:py-9"
    >
      {/* =====================================================
          BACKGROUND
      ====================================================== */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#00356B]/[0.04] blur-[130px]" />
        <div className="absolute bottom-[-200px] right-[-100px] h-[450px] w-[450px] rounded-full bg-[#00356B]/[0.035] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

        {/* =================================================
            HEADING
        ================================================== */}
        <div className="mx-auto max-w-6xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00356B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00356B]" />
            How We Work
          </div>

          <h2 className="text-[34px] font-extrabold  leading-[1.05] tracking-[-0.035em] text-[#061A2A] sm:text-[44px] lg:text-[52px]">
           Our Plastic Processing & 
{" "}
            <span className="text-[#0d2461]">Recycling Machinery Manufacturing Process</span>
          </h2>

          <p className="mx-auto mt-4 max-w-7xl text-[13px] leading-6 text-slate-600 sm:text-[14px] sm:leading-6">
At Dharam Engg. Works, we prioritize quality throughout the manufacturing process, producing reliable and efficient machinery for plastics processing and recycling. Active since 1979, we combine over 40 years of industry experience with the expertise of skilled technicians and optimized equipment designs. Our product range includes, among others, plastic pelletizing machines, production lines for HDPE, rigid PVC, and LDPE pipes, as well as fully automated washing lines. Every machine is built at our facility in New Delhi under the supervision of qualified specialists. We place a strong emphasis on robust construction, high-quality components, operational efficiency, and the customization of equipment to meet individual client requirements. Through a continuous commitment to improvement and by incorporating feedback from our customers, we consistently enhance the quality of our products and provide reliable after-sales support.          </p>
        </div>

        {/* =================================================
            PROCESS GRID
        ================================================== */}
        <div className="relative mt-6 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">

          {/* Connecting line */}
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-[108px] hidden h-px bg-slate-200 lg:block" />

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <HomeReveal
                key={step.number}
                delay={index * 0.1}
                className={`group relative px-5 py-5 sm:px-6 lg:px-7 ${index !== processSteps.length - 1
                    ? "border-b border-slate-200 sm:border-b-0 lg:border-r"
                    : ""
                  }`}
              >
                {/* =================================================
                    NUMBER
                ================================================== */}
                <div className="relative h-[120px] overflow-hidden">

                  <span
                    className="
                      absolute left-0 top-2
                      font-black
                      text-[100px]
                      leading-none
                      tracking-[-0.08em]
                      text-[#00356B]/[0.09]
                      transition-all
                      duration-500
                      ease-out
                      group-hover:-translate-y-7
                      group-hover:text-[#0d2461]/[0.88]
                      group-hover:scale-[1.04]
                    "
                  >
                    {step.number}
                  </span>

                  {/* Active line */}
                  <span
                    className="
                      absolute bottom-2 left-0
                      h-[2px]
                      w-10
                      bg-[#00356B]/25
                      transition-all
                      duration-500
                      group-hover:w-20
                      group-hover:bg-[#00356B]
                    "
                  />
                  </div>

                {/* =================================================
                    CONTENT
                ================================================== */}
                <div className="relative">

                  {/* Icon */}
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[#00356B]/10 bg-[#00356B]/[0.04] text-[#00356B]/70 transition-all duration-300 group-hover:border-[#00356B]/30 group-hover:bg-[#00356B]/10 group-hover:text-[#00356B]">
                    <Icon className="text-[16px]" />
                  </div>

                  {/* Title */}
                  <h3 className="max-w-[250px] text-[12px] font-extrabold  leading-5 tracking-[0.05em] text-[#061A2A] transition-colors duration-300 group-hover:text-[#00356B] sm:text-[17px]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 max-w-[270px] text-[11px] leading-5 text-slate-600 transition-colors duration-300 group-hover:text-slate-800 sm:text-[12px]">
                    {step.description}
                  </p>

                  {/* Learn more */}
                  <div className="mt-5 flex items-center gap-2 overflow-hidden text-[9px] font-bold uppercase tracking-[0.1em] text-[#00356B]">
                    <span
                      className="
                        translate-y-3 opacity-0
                        transition-all duration-300
                        group-hover:translate-y-0
                        group-hover:opacity-100
                      "
                    >
                      Next Step
                    </span>

                    <FiArrowRight
                      className="
                        translate-x-[-10px]
                        opacity-0
                        transition-all duration-300
                        group-hover:translate-x-0
                        group-hover:opacity-100
                      "
                    />
                  </div>
                </div>
                </HomeReveal>
            );
          })}
        </div>

        {/* =================================================
            CTA
        ================================================== */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex h-12 items-center gap-3 rounded-md bg-[#00356B] px-6 text-[12px] font-bold uppercase tracking-[0.05em] text-white shadow-[0_8px_25px_rgba(0,53,107,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#061A2A] hover:shadow-[0_12px_32px_rgba(0,53,107,0.25)]"
          >
            <span>Contact Us for Plant Processing Machinery</span>

            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-white/10">
              <FiArrowRight className="text-[14px] transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}