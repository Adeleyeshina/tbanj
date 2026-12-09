'use client'
import React from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { Compass } from 'lucide-react'
import Container from '@/components/ui/container'
// TODO: Replace static properties import with live backend API data once database is connected.
import { properties } from '@/lib/data'

const PropertyMap = dynamic(() => import('./propertymap'), {
    ssr: false,
    loading: () => (
        <div className="h-80 sm:h-105 rounded-2xl bg-neutral-800 border border-white/10 flex items-center justify-center text-xs text-neutral-400">
            Loading interactive property map...
        </div>
    ),
})

const ExploreMap = () => {
    return (
        <section className="py-0">
            <Container>
                <div className="bg-neutral-900 rounded-3xl p-6 sm:p-8 text-white space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/40 border border-brand-primary/60 text-xs font-semibold text-brand-accent mb-2">
                                <Compass className="w-3.5 h-3.5" />
                                <span>Geographic Exploration</span>
                            </div>
                            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                                Explore Verified Locations Across Ibadan &amp; Lagos
                            </h2>
                            <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl">
                                Pinpoint residential layouts and properties in Bodija, Moniya, Akobo, Jericho, Ikoyi, and Lekki Phase 1. Click any price pin to view details or chat on WhatsApp.
                            </p>
                        </div>

                        <Link
                            href="/apartments"
                            className="px-5 py-2.5 rounded-xl bg-brand-accent text-neutral-950 font-bold text-xs hover:brightness-95 transition-colors shrink-0 self-start md:self-auto"
                        >
                            Explore All Properties
                        </Link>
                    </div>

                    <PropertyMap properties={properties} />
                </div>
            </Container>
        </section>
    )
}

export default ExploreMap
