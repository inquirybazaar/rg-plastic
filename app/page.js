import AboutSection from "@/compoents/home/About";
import Cta from "@/compoents/home/Cta";
import FAQSection from "@/compoents/home/FAQSection";
import Hero from "@/compoents/home/Hero";
import Industry from "@/compoents/home/Industry";
import MachineryCTA from "@/compoents/home/MachineryCTA";
import ProductSlider from "@/compoents/home/ProductSlider";
import Testimonials from "@/compoents/home/Testimonials";
// import Why2 from "@/compoents/home/Why2";
import Whychoose from "@/compoents/home/Whychoose";
import Work from "@/compoents/home/Work";
import HomeReveal from "@/compoents/home/HomeReveal";
import ServiceSupport from "@/compoents/home/ServiceSupport";
// import Footer from "@/compoents/layout/Footer";
// import Navbar from "@/compoents/layout/Navbar";
// import Image from "next/image";

export const metadata = {
  title: "Plastic Processing & Recycling Machinery Manufacturer | Dharam Engg",
  description:
    "Dharam Engg. Works is a leading plastic processing and recycling machinery manufacturer in India, offering granule machines, extruders, pipe machines and recycling solutions.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>

      <HomeReveal><Hero /></HomeReveal>
      <HomeReveal><AboutSection /></HomeReveal>
      <HomeReveal><ProductSlider /></HomeReveal>
      <HomeReveal><Work /></HomeReveal>
      <HomeReveal><ServiceSupport /></HomeReveal>
      <HomeReveal><Whychoose /></HomeReveal>
      {/* <Why2/> */}
      <HomeReveal><Industry /></HomeReveal>
      <HomeReveal><Testimonials /></HomeReveal>
      <HomeReveal><MachineryCTA /></HomeReveal>
      <HomeReveal><FAQSection /></HomeReveal>
      <HomeReveal><Cta /></HomeReveal>

    </>
  );
}
