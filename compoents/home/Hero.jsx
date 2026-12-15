"use client";

import { FiArrowRight, FiFileText } from "react-icons/fi";
import { useRef, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import PopupForm from "../PopupForm";

const heroSlides = [
  {
    image: "/slide3.png",
    mobileImage: "/mob3.webp",
    machineName: "Two Stage Granule Machine",
    alt: "Plastic Processing and Recycling Machinery Manufacturer in India",
  },
  {
    image: "/slide-2.webp",
    mobileImage: "/mob.webp",
    machineName: "Vented Extruder Granule Machine",
    alt: "Industrial Plastic Recycling Machine by Dharam Engg. Works",
  },
  {
    image: "/slide-4.webp",
    mobileImage: "/mob2.webp",
    machineName: "Agglomerator Machine",
    alt: "Plastic Granule Making and Processing Machine",
  },
];

export default function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

  const swiperRef = useRef(null);

  const HeadingTag = activeSlideIndex === 0 ? "h1" : "h2";


   const openQuotePopup = () => {
    setIsPopupOpen(true);
    closeMobileMenu();
  };

  return (
    <>
    <section
      className="
        relative isolate w-full mt-25 md:mt-9 overflow-hidden
        bg-[#07110f]
        sm:h-screen 
       
      "
    >
      {/* BACKGROUND IMAGE SLIDER */}
      <div
        className="
          relative z-0 w-full
          h-[clamp(280px,90vw,480px)]
          sm:absolute sm:inset-0 sm:h-full
        "
      >
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
          loop={true}
          speed={1200}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onRealIndexChange={(swiper) =>
            setActiveSlideIndex(swiper.realIndex)
          }
          className="h-full w-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide
              key={index}
              className="h-full! w-full"
            >
              <picture className="block h-full md:h-200 w-full">
                {/* MOBILE BANNER */}
                <source
                  media="(max-width: 639px)"
                  srcSet={slide.mobileImage}
                />

                {/* DESKTOP BANNER */}
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={
                    index === 0 ? "high" : "auto"
                  }
                  className="
                    block h-full w-full
                    object-cover object-center
                    sm:object-cover sm:object-center
                    sm:translate-y-20
                  "
                />
              </picture>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* MOBILE IMAGE GRADIENT */}
        <div
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0 z-[2]
            h-20
            bg-gradient-to-t
            from-[#07110f]
            via-[#07110f]/40
            to-transparent
            sm:hidden
          "
        />
      </div>

      {/* DESKTOP LEFT OVERLAY */}
      <div
        className="
          pointer-events-none absolute inset-0 z-[1]
          hidden sm:block
          bg-gradient-to-r
          from-[#07110f]/55
          via-[#07110f]/5
          to-transparent
        "
      />

      {/* DESKTOP BOTTOM OVERLAY */}
      <div
        className="
          pointer-events-none absolute inset-0 z-[1]
          hidden sm:block
          bg-gradient-to-t
          from-[#07110f]
          via-[#07110f]/15
          to-transparent
        "
      />

      {/* HERO CONTENT */}
      <div
        className="
          relative z-10 -mt-4
          sm:absolute sm:inset-x-0 sm:bottom-0
          sm:mt-0
        "
      >
        <div
          className="
            mx-auto w-full max-w-[1500px]
            px-4 pb-2
            min-[400px]:px-5
            sm:px-10 sm:pb-20
            lg:px-16 lg:pb-20
          "
        >
          <div className="max-w-[850px]">

            {/* HEADING */}
            <HeadingTag
              className="
                max-w-[950px]
                text-[clamp(26px,7.5vw,38px)]
                font-extrabold
                leading-[1.12]
                tracking-[-0.045em]
                text-white
                sm:text-[45px]
                lg:text-[55px]
                lg:leading-[1.15]
              "
            >
              {heroSlides[activeSlideIndex].machineName}
            </HeadingTag>

            {/* DESCRIPTION */}
            <p
              className="
                mt-3 max-w-[650px]
                text-[13px] md:leading-[1.7]
                text-white/75
                min-[400px]:text-[14px]
                sm:mt-2 sm:text-[15px]
                sm:leading-6
              "
            >
              Dharam Engg Work is an experienced plastic
              Processing Machine Manufacturer offering
              vented extruders, granule machines, Thermocol
              and EPS recycling machines.
            </p>

            {/* CTA BUTTONS */}
            <div
              className="
                mt-2 grid grid-cols-1 gap-2.5
                min-[360px]:grid-cols-2
                sm:mt-7 sm:flex sm:flex-row sm:gap-3
              "
            >
              {/* EXPLORE MACHINES */}
              <a
                href="/products"
                className="
                  group inline-flex
                  min-h-[46px] w-full
                  items-center justify-center gap-2
                  rounded-md bg-[#0d2461]
                  px-2 py-3
                  text-[11px] font-bold text-white
                  shadow-lg transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#bb8e2e]
                  min-[400px]:text-[12px]
                  sm:h-12 sm:w-auto sm:gap-3
                  sm:px-7 sm:py-0 sm:text-[13px]
                "
              >
                Explore Machines

                <FiArrowRight
                  className="
                    shrink-0 text-base
                    transition-transform duration-300
                    group-hover:translate-x-1
                    sm:text-lg
                  "
                />
              </a>

              {/* REQUEST A QUOTE */}
              <button
                onClick={openQuotePopup}
                className="
                  group inline-flex
                  min-h-[46px] w-full
                  items-center justify-center gap-2
                  rounded-md border border-white/30
                  bg-white/10 px-2 py-3
                  text-[11px] font-bold text-white
                  backdrop-blur-md
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-white/20
                  min-[400px]:text-[12px]
                  sm:h-12 sm:w-auto sm:gap-3
                  sm:px-7 sm:py-0 sm:text-[13px]
                "
              >
                <FiFileText className="shrink-0 text-base" />

                Request a Quote
              </button>
            </div>

            {/* MOBILE SLIDE INDICATORS */}
            <div
              className="
                mt-4 flex items-center
                justify-center gap-2
                sm:hidden
              "
            >
              {heroSlides.map((slide, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show ${slide.machineName}`}
                  aria-current={
                    activeSlideIndex === index
                      ? "true"
                      : undefined
                  }
                  onClick={() =>
                    swiperRef.current?.slideToLoop(index)
                  }
                  className="flex h-6 items-center"
                >
                  <span
                    className={`
                      block h-[4px] rounded-full
                      transition-all duration-500
                      ${
                        activeSlideIndex === index
                          ? "w-8 bg-[#159ed8]"
                          : "w-3 bg-white/30"
                      }
                    `}
                  />
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* BOTTOM ACCENT */}
      <div
        className="
          absolute bottom-0 left-0 z-20
          h-[4px] w-full
          bg-gradient-to-r
          from-[#159ed8]
          via-[#0d2461]
          to-transparent
        "
      />


      
    </section>
    <PopupForm
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
        />
    </>
  );
}