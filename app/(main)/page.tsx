import Hero from '@/components/page/home/hero'
import Secondsection from '@/components/page/home/secondsection'
import FeaturedProperties from '@/components/page/home/featuredproperties'
import ExploreMap from '@/components/page/home/exploremap'
import Neighborhoods from '@/components/page/home/neighborhoods'
import WhyChoose from '@/components/page/home/whychoose'
import CTABanner from '@/components/page/home/ctabanner'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Geouthpex Concept | Surveying, Architecture, Documentation & Real Estate',
    description:
        'Geouthpex Concept Nig. Ltd (BN: 7788245) — Genuine land surveying, registered survey plans, 2D/3D architectural design, property verification, and real estate investment in Nigeria.',
}

const Home = () => {
  return (
    <>
      <Hero />
      <Secondsection />
      <FeaturedProperties />
      <ExploreMap />
      <Neighborhoods />
      <WhyChoose />
      <CTABanner />
    </>
  )
}

export default Home
