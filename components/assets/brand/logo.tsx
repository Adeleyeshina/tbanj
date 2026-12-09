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

    return (
        <div className={cn('inline-flex items-center gap-2 sm:gap-3', className)}>
            <div
                className={cn(
                    'relative rounded-full overflow-hidden shadow-md shrink-0 ring-1 ring-brand-accent/40 bg-[#061536]',
                    size === 'sm' ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-9 h-9 sm:w-11 sm:h-11'
                )}
            >
                <Image
                    src="/logo.png"
                    alt="Geouthpex Concept Logo"
                    fill
                    sizes="44px"
                    className="object-cover"
                    priority
                />
            </div>

            <div className="flex flex-col text-left min-w-0">
                <span
                    className={cn(
                        'font-heading font-extrabold tracking-tight leading-none whitespace-nowrap',
                        size === 'sm' ? 'text-base sm:text-xl' : 'text-base sm:text-xl md:text-2xl',
                        isLightText ? 'text-white' : 'text-neutral-900'
                    )}
                >
                    GEOUTHPEX <span className="text-brand-accent">CONCEPT</span>
                </span>
                {showTagline && (
                    <span
                        className={cn(
                            'text-[8px] sm:text-[9.5px] tracking-[0.08em] sm:tracking-[0.14em] uppercase font-semibold mt-1 whitespace-nowrap',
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
