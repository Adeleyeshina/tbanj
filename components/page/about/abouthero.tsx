import React from 'react'
import { Sparkles } from 'lucide-react'
import PageHero from '@/components/ui/page-hero'

const AboutHero = () => {
    return (
        <PageHero
            kicker="Geouthpex Concept Nig. Ltd (BN: 7788245)"
            kickerIcon={<Sparkles className="w-3.5 h-3.5" />}
            title={
                <>
                    Shaping Tomorrow&apos;s Landscape with <span className="text-brand-accent">Accuracy &amp; Integrity</span>
                </>
            }
            subtitle="A dedicated Surveying, Architectural Design, Property Documentation, and Real Estate firm helping clients verify land, secure genuine titles, and build with peace of mind."
            image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
        />
    )
}

export default AboutHero
