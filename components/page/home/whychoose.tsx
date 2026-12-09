'use client'
import Container from '@/components/ui/container'
import SectionHeading from '@/components/ui/section-heading'
import { Compass, FileCheck, Building2, ShieldCheck } from 'lucide-react'
import React from 'react'
import { LucideIcon } from 'lucide-react'

const services: { icon: LucideIcon; title: string; description: string; points: string[]; accent: string }[] = [
    {
        icon: ShieldCheck,
        title: 'Property Verification & Documentation',
        description:
            'Buying land is only the first step—proper documentation gives legal ownership and peace of mind. Avoid land scams, government acquisition, and future disputes.',
        points: [
            'Pre-purchase ownership & acquisition status check',
            'Land charting, title search & survey authenticity',
            'C of O, Deed of Assignment & document regularization',
        ],
        accent: 'bg-emerald-100 text-emerald-800',
    },
    {
        icon: Compass,
        title: 'Land Surveying & Mapping',
        description:
            'Genuine and registered survey plan preparation using modern surveying equipment and established industry procedures for accurate boundary and location records.',
        points: [
            'Registered survey plan preparation',
            'Topographic & engineering surveys',
            'Boundary demarcation & layout planning',
        ],
        accent: 'bg-amber-100 text-amber-800',
    },
    {
        icon: Building2,
        title: 'Architecture & Project Supervision',
        description:
            'Creative, functional, and aesthetic building designs tailored to your needs, backed by structural approvals and end-to-end construction supervision.',
        points: [
            '2D/3D architectural & structural design',
            'Building plan approval & interior visualization',
            'Full construction supervision & management',
        ],
        accent: 'bg-indigo-100 text-indigo-800',
    },
    {
        icon: FileCheck,
        title: 'Genuine Lands & Real Estate',
        description:
            'We help you buy, sell, and invest in verified residential layouts, plots, and developed properties that guarantee long-term value and growth.',
        points: [
            'Verified land sales & residential layouts',
            'Property sales, purchase & market advisory',
            'Direct owner consultation with zero middlemen',
        ],
        accent: 'bg-sky-100 text-sky-800',
    },
]

const WhyChoose = () => {
    return (
        <section className="bg-neutral-50 border-y border-neutral-200/80 py-16">
            <Container>
                <SectionHeading
                    kicker="What We Offer"
                    title="Trusted Surveying, Architecture &amp; Property Documentation"
                    subtitle="Before you pay for any land, talk to Geouthpex Concept first. We protect your investment from verification to construction."
                    className="mb-12"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {services.map((service) => {
                        const Icon = service.icon
                        return (
                            <div
                                key={service.title}
                                className="bg-white p-7 rounded-2xl border border-neutral-200/80 shadow-sm space-y-4"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${service.accent}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <h3 className="font-heading font-bold text-lg text-neutral-900">
                                            {service.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                                <ul className="space-y-1.5 pt-2 border-t border-neutral-100 text-xs text-neutral-700 font-medium">
                                    {service.points.map((pt) => (
                                        <li key={pt} className="flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}

export default WhyChoose
