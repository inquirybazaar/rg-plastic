import { notFound } from "next/navigation";
import { products } from "@/data/data";
import SingleProduct from "./SingleProduct";

const productMetadata = {
  "vented-extruder-granule-machine": {
    title: "Vented Extruder Granule Machine Manufacturer in India",
    description:
      "Dharam Engg. Works manufactures vented extruder granule machines for plastic recycling and processing, designed for efficient material processing and granule production.",
  },
  "two-stage-granule-machine": {
    title: "Two Stage Granule Machine Manufacturer in India",
    description:
      "Explore two stage granule machines for plastic processing and recycling applications, designed for efficient extrusion and consistent granule production.",
  },
  "granule-machine-thermocol-eps-recycling": {
    title: "Thermocol & EPS Recycling Machine Manufacturer in India",
    description:
      "Manufacturer of Thermocol and EPS recycling machines for processing expanded polystyrene waste into reusable material for plastic recycling applications.",
  },
  "mixture-machine": {
    title: "Industrial Plastic Mixture Machine Manufacturer in India",
    description:
      "Dharam Engg. Works offers industrial plastic mixture machines for blending raw materials, additives and colours used in plastic processing.",
  },
  "agglomerator-machine": {
    title: "Plastic Agglomerator Machine Manufacturer in India",
    description:
      "Get plastic agglomerator machines for processing lightweight plastic films and scrap into dense material for further recycling and processing.",
  },
  "hydro-machine": {
    title: "Hydro Machine Manufacturer for Plastic Recycling",
    description:
      "Explore hydro machines for plastic recycling and processing applications. Contact Dharam Engg. Works for machinery details and quotations.",
  },
  "cast-washing-machine": {
    title: "Plastic Cast Washing Machine Manufacturer in India",
    description:
      "Discover cast washing machines for plastic recycling and material cleaning applications, designed to support efficient plastic processing operations.",
  },
  "plastic-grinder-machine-crusher": {
    title: "Plastic Grinder Machine Manufacturer in India",
    description:
      "Dharam Engg. Works manufactures plastic grinder machines for scrap grinding, material size reduction and industrial plastic recycling applications.",
  },
  "plastic-washing-line-drying-unit": {
    title: "Plastic Washing Line Manufacturer in India",
    description:
      "Explore plastic washing lines and drying units for cleaning and processing plastic waste in industrial recycling operations.",
  },
  "dust-separator-machine": {
    title: "Industrial Dust Separator Machine Manufacturer in India",
    description:
      "Get industrial dust separator machines for separating dust and unwanted particles during plastic processing and recycling operations.",
  },
  "pvc-pipe-machine": {
    title: "PVC Pipe Machine Manufacturer in India",
    description:
      "Dharam Engg. Works offers PVC pipe manufacturing machines for plastic processing industries, designed for reliable pipe extrusion and production.",
  },
  "pvc-garden-pipe-machine": {
    title: "PVC Garden Pipe Machine Manufacturer in India",
    description:
      "Manufacturer of PVC garden pipe machines for flexible pipe production, offering reliable plastic processing and extrusion machinery solutions.",
  },
  "d2-grinder-machine": {
    title: "D2 Plastic Grinder Machine Manufacturer in India",
    description:
      "Explore D2 grinder machines for plastic scrap grinding and size reduction, suitable for industrial plastic recycling and processing applications.",
  },
  "hdpe-pipe-machine": {
    title: "HDPE Pipe Machine Manufacturer in India",
    description:
      "Dharam Engg. Works manufactures HDPE pipe machines for industrial plastic processing, pipe extrusion and HDPE pipe production requirements.",
  },
  "agriculture-pipe-machine": {
    title: "Agricultural Pipe Machine Manufacturer in India",
    description:
      "Get agricultural pipe manufacturing machines for plastic pipe production, designed to meet industrial extrusion and processing requirements.",
  },
  "pvc-suction-hose-pipe-plant-without-mixture": {
    title: "PVC Suction Hose Pipe Plant Manufacturer in India",
    description:
      "Explore PVC suction hose pipe plants without mixture machines for plastic hose manufacturing and industrial processing applications.",
  },
  "braided-pipe-machine": {
    title: "Braided Pipe Machine Manufacturer in India",
    description:
      "Dharam Engg. Works offers braided pipe manufacturing machines for plastic pipe extrusion and hose production applications.",
  },
  "t-die-sheet-line-machine": {
    title: "T Die Sheet Line Machine Manufacturer in India",
    description:
      "Manufacturer of T Die sheet line machines for plastic sheet extrusion, processing and industrial sheet production applications.",
  },
  "tarpaulin-machine": {
    title: "Tarpaulin Manufacturing Machine Manufacturer in India",
    description:
      "Explore tarpaulin manufacturing machines for plastic sheet and tarpaulin production, designed for industrial plastic processing requirements.",
  },
  "twin-screw-pipe-machine": {
    title: "Twin Screw Pipe Extrusion Machine Manufacturer in India",
    description:
      "Get twin screw pipe extrusion machines for industrial plastic processing and pipe manufacturing applications from Dharam Engg. Works.",
  },
  "sutli-machine": {
    title: "Plastic Sutli Making Machine Manufacturer in India",
    description:
      "Dharam Engg. Works manufactures sutli making machines for plastic twine and sutli production, supporting industrial plastic processing requirements.",
  },
  "box-strapping-machine-plant": {
    title: "Box Strapping Machine Plant Manufacturer in India",
    description:
      "Explore box strapping machine plants for plastic strapping production and industrial packaging material manufacturing applications.",
  },
  "hot-and-cold-mixture-machine": {
    title: "Hot and Cold Plastic Mixer Machine Manufacturer in India",
    description:
      "Get hot and cold mixture machines for blending plastic raw materials and additives in industrial plastic processing applications.",
  },
  "monolayer-film-machine": {
    title: "Monolayer Film Machine Manufacturer in India",
    description:
      "Manufacturer of monolayer film machines for HDPE, LDPE and LLDPE plastic film extrusion and industrial packaging production.",
  },
  "aba-film-machine": {
    title: "ABA Film Extrusion Machine Manufacturer in India",
    description:
      "Explore ABA film extrusion machines for multilayer plastic film production and industrial plastic processing applications.",
  },
  "ldpe-film-machine": {
    title: "LDPE Film Making Machine Manufacturer in India",
    description:
      "Dharam Engg. Works manufactures LDPE film machines for plastic film extrusion, packaging film production and industrial processing.",
  },
  "hm-mini-machine": {
    title: "HM Mini Machine Manufacturer in India",
    description:
      "Explore HM Mini machines for plastic processing and manufacturing applications. Contact Dharam Engg. Works for product specifications and quotations.",
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const metadata = productMetadata[slug];

  if (!metadata) {
    return { title: "Product Not Found" };
  }

  return {
    ...metadata,
    alternates: {
      canonical: `/products/${encodeURIComponent(slug)}`,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return <SingleProduct product={product} />;
}