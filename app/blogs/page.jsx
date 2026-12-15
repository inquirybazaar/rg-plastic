import React from 'react'
import Blogs from './Blogs'

export const metadata = {
  title: "Plastic Processing & Recycling Machinery Blogs | Dharam Engg. Works",
  description:
    "Read informative blogs about plastic processing machinery, recycling technology, extrusion machines, granule production and industrial machinery solutions.",
  alternates: {
    canonical: "/blogs",
  },
}

export default function page() {
  return (
    <>
    <Blogs/>
    </>
  )
}
