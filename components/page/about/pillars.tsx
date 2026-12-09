import React from 'react'
import { ShieldCheck, Sparkles, MessageCircle, Award } from 'lucide-react'
import { LucideIcon } from 'lucide-react'
import Container from '@/components/ui/container'
import SectionHeading from '@/components/ui/section-heading'

const pillars: { icon: LucideIcon; title: string; description: string; accent: string }[] = [
    {
        icon: ShieldCheck,
        title: 'Pre-Purchase Verification',
        description:
            'We verify ownership status, government acquisition/encumbrances, survey plan authenticity, and boundary details before you pay.',
        accent: 'bg-emerald-100 text-emerald-800',
    },
    {
        icon: Sparkles,
        title: 'Genuine Survey & Charting',
        description:
            'Accurate land surveying, topographic mapping, and registered survey plan preparation using modern surveying equipment.',
        accent: 'bg-amber-100 text-amber-800',
    },
    {
        icon: MessageCircle,
        title: '2D/3D Design & Supervision',
        description:
            'Functional architectural and structural designs, building plan approvals, and end-to-end construction supervision.',
        accent: 'bg-indigo-100 text-indigo-800',
    },
    {
        icon: Award,
        title: 'Title & Documentation',
        description:
            'Complete processing and regularization for Certificate of Occupancy (C of O), Deed of Assignment, and Governor\'s Consent.',
        accent: 'bg-rose-100 text-rose-800',
    },
]

const Pillars = () => {
    return (
        <section className="bg-neutral-50 border-y border-neutral-200/80 py-16 ">
            <Container>
                <SectionHeading
                    kicker="Core Principles"
                    title="The Four Pillars of Geouthpex Concept"
                    className="mb-12"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pillars.map((pillar) => {
                        const Icon = pillar.icon
                        return (
                            <div
                                key={pillar.title}
                                className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-3"
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${pillar.accent}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <h3 className="font-heading font-bold text-base text-neutral-900">
                                    {pillar.title}
                                </h3>
                                <p className="text-xs text-neutral-600 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}

export default Pillars
