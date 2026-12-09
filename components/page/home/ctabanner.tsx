import React from 'react'
import { Calendar } from 'lucide-react'
import CTASection from '@/components/ui/cta-section'
import { WhatsApp } from '@/components/assets/brand/whatsapp'
import { getWhatsAppUrl } from '@/lib/site-config'

const CTABanner = () => {
    return (
        <CTASection
            kicker="Verify • Plan • Document • Protect"
            title="Before You Pay for Any Land, Talk to Geouthpex Concept First."
            subtitle="Don't wait until ownership disputes arise. Contact us for land verification, registered survey plans, architectural designs, or direct property acquisition."
            variant="brand"
            primaryAction={{
                label: 'Chat on WhatsApp',
                href: getWhatsAppUrl(),
                external: true,
                icon: <WhatsApp className="w-4 h-4" />,
            }}
            secondaryAction={{
                label: 'Book Consultation',
                href: '/contact',
                icon: <Calendar className="w-4 h-4 text-brand-accent" />,
            }}
        />
    )
}

export default CTABanner
