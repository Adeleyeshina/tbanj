import React from 'react'
import type { Metadata } from 'next'
import ContactHeader from '@/components/page/contact/contactheader'
import QuickStrip from '@/components/page/contact/quickstrip'
import ContactContent from '@/components/page/contact/contactcontent'

export const metadata: Metadata = {
    title: 'Contact Us | Geouthpex Concept',
    description:
        'Book a land verification, registered survey plan, architectural consultation, or property inspection with Geouthpex Concept via WhatsApp, phone, or our contact form.',
}

const Contact = () => {
    return (
        <>
            <ContactHeader />
            <QuickStrip />
            <ContactContent />
        </>
    )
}

export default Contact
