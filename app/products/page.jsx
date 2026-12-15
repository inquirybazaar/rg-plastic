import React from 'react'
import Products from './Products'

export const metadata = {
  title: "Plastic Processing & Recycling Machinery | Products",
  description:
    "Explore plastic processing and recycling machinery, including granule machines, extruders, grinders, washing lines, pipe machines and film plants.",
  alternates: {
    canonical: "/products",
  },
}

export default function page() {
  return (
    <>
    <Products/>
    </>
  )
}
