"use client";

export default function CompanyStats() {
  const stats = [
    {
      number: "10+",
      label: "Years of Experience",
    },
    {
      number: "500+",
      label: "Machines Supplied",
    },
    {
      number: "100+",
      label: "Happy Clients",
    },
    {
      number: "25+",
      label: "Product Solutions",
    },
  ];

  return (
    <section className="bg-white py-6 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* INTRO */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[17px] leading-[1.55] text-[#222] sm:text-[20px] lg:text-[22px]">
            <span>
             We manufacture machinery for producing plastic granules, production lines for HDPE, rigid PVC, and LDPE pipes, fully automated washing lines, equipment for manufacturing agricultural and garden pipes, machinery for producing plastic twine, tarpaulin production lines, plastic waste crushers, slow-speed granulators, dryers, and other equipment for plastics processing.
{" "}
            </span>

           

            <span>
              {" "}These machines are manufactured at our production facility under the supervision of highly qualified, experienced, and trained technicians. We specialize in the production of recycling machinery. One of our greatest achievements is the creation of a fully automated processing line—the first of its kind in India.

            </span>
          </p>

          <p className="mt-1 text-[17px] leading-[1.55] text-gray-400 sm:text-[20px] lg:text-[22px]">
           For several years, our company has enjoyed a reputation as a trusted entity in the plastics processing machinery manufacturing industry. We make every effort to meet our clients' expectations to the fullest extent possible.
Our valued clients are located throughout India. We also export our machines to South Africa, Nepal, Bangladesh, Nigeria, Oman, Saudi Arabia, Iran, Dubai, and other international markets.

          </p>

           <span className="text-[#0d2461] mt-1 text-[17px] leading-[1.55] sm:text-[20px] lg:text-[22px]">
          In the future, we will continue to refine our products and introduce innovations, drawing on suggestions and feedback from our customers.

            </span>
        </div>

        {/* STATS */}
 
<div className="mt-14 grid grid-cols-2 gap-y-10 sm:mt-16 sm:grid-cols-4 sm:gap-y-0">
  {stats.map((stat, index) => (
    <div
      key={stat.label}
      className={`group cursor-pointer text-center transition-all duration-300 ease-out hover:scale-110 ${
        index !== 0 ? "sm:border-l sm:border-gray-200" : ""
      }`}
    >
      <div className="text-4xl font-semibold tracking-tight text-[#111] transition-colors duration-300 group-hover:text-[#0D2461] sm:text-5xl lg:text-[52px]">
        {stat.number}
      </div>

      <div className="mt-2 text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-[#0D2461] sm:text-sm">
        {stat.label}
      </div>
    </div>
  ))}
</div>

      </div>
    </section>
  );
}