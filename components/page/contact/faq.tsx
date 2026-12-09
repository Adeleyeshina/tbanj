'use client'
import React, { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'

const faqs = [
    {
        q: 'Why should I verify land with Geouthpex Concept before paying?',
        a: 'A purchase agreement and payment receipt alone do not guarantee ownership. We verify ownership status, government acquisition/encumbrances, survey plan authenticity, and boundary details before you pay.',
    },
    {
        q: 'What does your registered survey plan preparation cover?',
        a: 'We conduct accurate field surveying with modern equipment, prepare genuine registered survey plans, handle land charting and title searches, and assist with property documentation regularization.',
    },
    {
        q: 'Do you handle architectural designs and construction supervision?',
        a: 'Yes. We provide 2D/3D architectural and structural designs, building plan approvals, interior visualization, and end-to-end project supervision and management.',
    },
    {
        q: 'How do I contact the owner for a listed land or property?',
        a: 'Every listing on our website connects directly to Geouthpex Concept via WhatsApp, phone call, or our consultation booking form—no third-party marketers or middlemen.',
    },
]

const FAQ = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(null)

    return (
        <div className="bg-neutral-50 p-6 rounded-3xl border border-neutral-200 space-y-3">
            <h4 className="font-heading font-bold text-sm text-neutral-900 flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-brand-primary" />
                <span>Inspection FAQs</span>
            </h4>

            {faqs.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                    <div key={index} className="bg-white rounded-xl border border-neutral-200/80 overflow-hidden">
                        <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : index)}
                            className="w-full p-3 text-left text-xs font-bold text-neutral-800 flex items-center justify-between gap-2"
                        >
                            <span>{faq.q}</span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform text-neutral-400 shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                            <div className="px-3 pb-3 text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-2 bg-neutral-50/50">
                                {faq.a}
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default FAQ
