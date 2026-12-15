import React from 'react'
import Sitemap from './Sitemap'

export const metadata = {
  alternates: {
    canonical: "/sitemap",
  },
}

export default function page() {
  return (
    <>
    <Sitemap/>
    </>
  )
}
