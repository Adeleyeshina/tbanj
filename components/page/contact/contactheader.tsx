import React from 'react'
import Container from '@/components/ui/container'

const ContactHeader = () => {
    return (
        <section className="pt-12 sm:pt-16 pb-4">
            <Container>
                <div className="text-center max-w-3xl mx-auto space-y-3">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-brand-accent">
                        Connect With Us
                    </span>
                    <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-neutral-900 tracking-tight">
                        Verify Your Land or Book a Consultation
                    </h1>
                    <p className="text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto">
                        Whether you need pre-purchase land verification, a registered survey plan, 2D/3D architectural design, or a property inspection, reach Geouthpex Concept directly.
                    </p>
                </div>
            </Container>
        </section>
    )
}

export default ContactHeader
