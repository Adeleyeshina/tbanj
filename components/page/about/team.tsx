import React from 'react'
import Image from 'next/image'
import Container from '@/components/ui/container'
import SectionHeading from '@/components/ui/section-heading'

const team = [
    {
        name: 'Usman Taiwo Outhman',
        role: 'Principal Surveyor & Managing Director',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        bio: 'Leading Geouthpex Concept Nig. Ltd (BN: 7788245) in land surveying, title verification, architectural design, and real estate advisory.',
    },
    {
        name: 'Surveying & Charting Desk',
        role: 'Land Verification & Survey Plans',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        bio: 'Specialists in pre-purchase land verification, government acquisition checks, boundary demarcation, and registered survey plans.',
    },
    {
        name: 'Architecture & Project Desk',
        role: '2D/3D Design & Site Supervision',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        bio: 'Delivering functional building designs, structural approvals, and transparent project supervision from planning to completion.',
    },
]

const Team = () => {
    return (
        <section className="pt-16 sm:pt-24">
            <Container>
                <SectionHeading
                    kicker="Our Practice"
                    title="Professional Surveying, Design &amp; Advisory"
                    subtitle="Dedicated specialists committed to protecting your land, documentation, and real estate investments."
                    className="mb-12"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member) => (
                        <div
                            key={member.name}
                            className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm"
                        >
                            <div className="relative aspect-4/3 overflow-hidden bg-neutral-100">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    sizes="(min-width: 768px) 33vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-6 space-y-2">
                                <h3 className="font-heading font-bold text-lg text-neutral-900">
                                    {member.name}
                                </h3>
                                <p className="text-xs font-semibold text-brand-primary">
                                    {member.role}
                                </p>
                                <p className="text-xs text-neutral-500 leading-relaxed pt-2 border-t border-neutral-100">
                                    {member.bio}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default Team
