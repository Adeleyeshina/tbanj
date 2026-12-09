export const siteConfig = {
    name: 'Geouthpex Concept',
    legalName: 'Geouthpex Concept Nig. Ltd',
    bnNumber: 'BN: 7788245',
    tagline: 'Real Estate. Real Value. Real Trust.',
    motto: "Shaping Tomorrow's Landscape",
    description:
        'Geouthpex Concept (BN: 7788245) is a trusted Surveying, Architectural Design, Property Documentation, and Real Estate firm in Nigeria. We help buyers and property owners verify land, prepare registered survey plans, process titles, and invest with total peace of mind.',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'geouthpexconcept@gmail.com',
    address: process.env.NEXT_PUBLIC_ADDRESS ?? 'Joke Plaza, Bodija, Ibadan, Oyo State, Nigeria',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '2348021337171',
    officePhone: process.env.NEXT_PUBLIC_OFFICE_PHONE ?? '+234 802 133 7171',
    supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? '+234 816 457 4154',
    social: {
        instagram: 'https://instagram.com',
        facebook: 'https://facebook.com',
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
    },
} as const

export const getWhatsAppUrl = (
    number: string = siteConfig.whatsappNumber,
    message?: string
): string => {
    const base = `https://wa.me/${number.replace(/\D/g, '')}`
    return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const getCallUrl = (number: string = siteConfig.officePhone): string =>
    `tel:${number.replace(/\s+/g, '')}`

export const getMapUrl = (address: string = siteConfig.address): string =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export const getMailUrl = (email: string = siteConfig.email): string => `mailto:${email}`
