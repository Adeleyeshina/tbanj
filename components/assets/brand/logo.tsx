import React from 'react'
import Image from 'next/image'
import { cn } from '@/utils/cn'

interface GeouthpexLogoProps {
    variant?: 'light' | 'dark'
    showTagline?: boolean
    size?: 'sm' | 'md'
    className?: string
}

export const GeouthpexLogo: React.FC<GeouthpexLogoProps> = ({
    variant = 'dark',
    showTagline = true,
    size = 'md',
    className,
}) => {
    const isLightText = variant === 'light'
    const pxSize = size === 'sm' ? 40 : 44

    return (
        <div className={cn('inline-flex items-center gap-3', className)}>
            <div
                className="relative rounded-full overflow-hidden shadow-md shrink-0 ring-1 ring-brand-accent/40 bg-[#061536]"
                style={{ width: pxSize, height: pxSize }}
            >
                <Image
                    src="/logo.png"
                    alt="Geouthpex Concept Logo"
                    fill
                    sizes={`${pxSize}px`}
                    className="object-cover"
                    priority
                />
            </div>

            <div className="flex flex-col text-left">
                <span
                    className={cn(
                        'font-heading font-extrabold tracking-tight leading-none',
                        size === 'sm' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl',
                        isLightText ? 'text-white' : 'text-neutral-900'
                    )}
                >
                    GEOUTHPEX <span className="text-brand-accent">CONCEPT</span>
                </span>
                {showTagline && (
                    <span
                        className={cn(
                            'text-[9.5px] tracking-[0.14em] uppercase font-semibold mt-1',
                            isLightText ? 'text-neutral-400' : 'text-neutral-500'
                        )}
                    >
                        Surveying • Architecture • Real Estate
                    </span>
                )}
            </div>
        </div>
    )
}
