import React from 'react'
import AboutHero from '@/components/page/about/abouthero'
import StoryMission from '@/components/page/about/storymission'
import Pillars from '@/components/page/about/pillars'
import Team from '@/components/page/about/team'
import CTASection from '@/components/ui/cta-section'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'About Us | Geouthpex Concept',
    description:
        'Learn about Geouthpex Concept Nig. Ltd (BN: 7788245) — trusted Land Surveying, 2D/3D Architectural Design, Property Verification, Documentation, and Real Estate services in Nigeria.',
}

const About = () => {
    return (
        <>
            <AboutHero />
            <StoryMission />
            <Pillars />
            <Team />
            <CTASection
                kicker="Get In Touch"
                title="Ready to Verify a Property or Start Your Project?"
                subtitle="Browse our verified properties or speak directly with Geouthpex Concept on WhatsApp."
                variant="dark"
                primaryAction={{
                    label: 'Browse Properties',
                    href: '/apartments',
                    icon: <ArrowRight className="w-4 h-4" />,
                }}
                secondaryAction={{
                    label: 'Contact Advisory',
                    href: '/contact',
                }}
            />
        </>
    )
}

export default About
