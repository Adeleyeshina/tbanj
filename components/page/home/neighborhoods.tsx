import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Compass } from 'lucide-react'
import Container from '@/components/ui/container'
import SectionHeading from '@/components/ui/section-heading'

const neighborhoods = [
    {
        name: 'Bodija, Ibadan',
        count: 18,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        description: 'Our corporate base at Joke Plaza — prime residential & commercial corridor in Ibadan.',
    },
    {
        name: 'Moniya District',
        count: 24,
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
        description: 'Fast-growing residential layouts and affordable verified plots along Moniya/Iseyin Road.',
    },
    {
        name: 'Akobo & Jericho',
        count: 15,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
        description: 'Serene residential estates, heritage villas, and high-appreciation development plots.',
    },
    {
        name: 'Ikoyi & Lekki, Lagos',
        count: 12,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        description: 'Verified apartments, terraces, and high-yield real estate investments in Lagos.',
    },
]

const Neighborhoods = () => {
    return (
        <section className="py-16 sm:py-24">
            <Container>
                <SectionHeading
                    kicker="Key Corridors"
                    title="Explore Verified Locations"
                    subtitle="From rapidly developing Ibadan layouts to prime Lagos residential estates, every property is charted and verified."
                    className="mb-10"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {neighborhoods.map((nh) => (
                        <Link
                            key={nh.name}
                            href="/apartments"
                            className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md cursor-pointer border border-neutral-200 block"
                        >
                            <Image
                                src={nh.image}
                                alt={nh.name}
                                fill
                                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />

                            <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
                                <div className="self-end">
                                    <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold">
                                        {nh.count} Properties
                                    </span>
                                </div>

                                <div className="space-y-1.5">
                                    <h3 className="font-heading font-extrabold text-xl text-white group-hover:text-brand-accent transition-colors flex items-center justify-between">
                                        <span>{nh.name}</span>
                                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </h3>
                                    <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                                        {nh.description}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default Neighborhoods
