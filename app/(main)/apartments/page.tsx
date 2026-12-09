import React from 'react'
import type { Metadata } from 'next'
import ApartmentsContent from '@/components/page/apartments/apartmentscontent'

export const metadata: Metadata = {
    title: 'Verified Lands, Layouts & Properties | Geouthpex Concept',
    description:
        'Browse verified residential layouts, land plots, duplexes, and apartments with genuine survey plans and clean titles from Geouthpex Concept.',
}

const Apartments = () => {
    return <ApartmentsContent />
}

export default Apartments
