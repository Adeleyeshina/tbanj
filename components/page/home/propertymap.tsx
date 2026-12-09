'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { ArrowRight, MapPin } from 'lucide-react'
import { Property } from '@/components/card/propertycard'
import { WhatsApp } from '@/components/assets/brand/whatsapp'
import { getWhatsAppUrl, siteConfig } from '@/lib/site-config'

interface PropertyMapProps {
    properties: Property[]
}

const formatCompactPrice = (price: number): string => {
    if (price >= 1_000_000_000) return `₦${(price / 1_000_000_000).toFixed(1)}B`
    if (price >= 1_000_000) return `₦${(price / 1_000_000).toFixed(price % 1_000_000 === 0 ? 0 : 1)}M`
    if (price >= 1_000) return `₦${(price / 1_000).toFixed(0)}K`
    return `₦${price.toLocaleString()}`
}

const PropertyMap: React.FC<PropertyMapProps> = ({ properties }) => {
    const mapContainerRef = useRef<HTMLDivElement | null>(null)
    const mapInstanceRef = useRef<L.Map | null>(null)
    const markersLayerRef = useRef<L.LayerGroup | null>(null)

    const mappableProperties = useMemo(
        () => properties.filter((p) => typeof p.lat === 'number' && typeof p.lng === 'number'),
        [properties]
    )

    const [cityFilter, setCityFilter] = useState<'all' | 'Ibadan' | 'Lagos'>('all')
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(
        () => mappableProperties[0] ?? null
    )

    const visibleProperties = useMemo(() => {
        if (cityFilter === 'all') return mappableProperties
        return mappableProperties.filter((p) => p.city === cityFilter)
    }, [mappableProperties, cityFilter])

    // Initialize Leaflet map once
    useEffect(() => {
        if (!mapContainerRef.current || mapInstanceRef.current) return

        const map = L.map(mapContainerRef.current, {
            center: [7.15, 3.75],
            zoom: 8,
            scrollWheelZoom: false,
        })

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 18,
        }).addTo(map)

        const layerGroup = L.layerGroup().addTo(map)
        mapInstanceRef.current = map
        markersLayerRef.current = layerGroup

        return () => {
            map.remove()
            mapInstanceRef.current = null
            markersLayerRef.current = null
        }
    }, [])

    // Sync markers & bounds when visibleProperties or selectedProperty changes
    useEffect(() => {
        const map = mapInstanceRef.current
        const layerGroup = markersLayerRef.current
        if (!map || !layerGroup) return

        layerGroup.clearLayers()

        if (visibleProperties.length === 0) return

        const bounds: L.LatLngExpression[] = []

        visibleProperties.forEach((prop) => {
            const lat = prop.lat as number
            const lng = prop.lng as number
            bounds.push([lat, lng])

            const isSelected = selectedProperty?.id === prop.id
            const icon = L.divIcon({
                className: 'geouthpex-map-marker',
                html: `<div style="
                    background:${isSelected ? '#D4941A' : '#0B2559'};
                    color:${isSelected ? '#071430' : '#FFFFFF'};
                    border:2px solid ${isSelected ? '#FFFFFF' : '#D4941A'};
                    padding:4px 10px;
                    border-radius:9999px;
                    font-weight:800;
                    font-size:11px;
                    white-space:nowrap;
                    box-shadow:0 4px 12px rgba(0,0,0,0.35);
                    cursor:pointer;
                    transform:translate(-50%,-50%);
                ">${formatCompactPrice(prop.price)}</div>`,
                iconSize: [0, 0],
                iconAnchor: [0, 0],
            })

            const marker = L.marker([lat, lng], { icon })
            marker.on('click', () => {
                setSelectedProperty(prop)
            })
            marker.addTo(layerGroup)
        })

        if (bounds.length === 1) {
            map.setView(bounds[0], 13, { animate: true })
        } else {
            map.fitBounds(L.latLngBounds(bounds), { padding: [45, 45], maxZoom: 13 })
        }
    }, [visibleProperties, selectedProperty])

    return (
        <div className="space-y-4">
            {/* City Quick-Zoom Filter */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 bg-neutral-800 p-1 rounded-xl border border-white/10">
                    {(['all', 'Ibadan', 'Lagos'] as const).map((region) => (
                        <button
                            key={region}
                            type="button"
                            onClick={() => {
                                setCityFilter(region)
                                const next =
                                    region === 'all'
                                        ? mappableProperties
                                        : mappableProperties.filter((p) => p.city === region)
                                if (next[0]) setSelectedProperty(next[0])
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                cityFilter === region
                                    ? 'bg-brand-accent text-neutral-950'
                                    : 'text-neutral-300 hover:text-white'
                            }`}
                        >
                            {region === 'all' ? 'All Regions' : region}
                        </button>
                    ))}
                </div>

                <p className="text-xs text-neutral-400">
                    Click any price pin on the map to inspect property details
                </p>
            </div>

            {/* Map + Selected Property Card (below map on mobile, floating overlay on sm+) */}
            <div className="relative space-y-3 sm:space-y-0">
                <div className="relative h-72 sm:h-105 rounded-2xl overflow-hidden border border-white/10">
                    <div ref={mapContainerRef} className="w-full h-full z-0" />
                </div>

                {selectedProperty && (
                    <div className="sm:absolute sm:bottom-4 sm:left-4 sm:w-96 sm:z-400 bg-white text-neutral-900 rounded-2xl p-3.5 sm:p-4 shadow-2xl border border-neutral-200 space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <span className="inline-block px-2 py-0.5 rounded bg-brand-primary-light text-brand-primary text-[10px] font-bold uppercase tracking-wider">
                                    {selectedProperty.type} • {selectedProperty.pid}
                                </span>
                                <h3 className="font-heading font-bold text-sm text-neutral-900 mt-1 line-clamp-1">
                                    {selectedProperty.title}
                                </h3>
                                <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-0.5">
                                    <MapPin className="w-3 h-3 text-brand-accent shrink-0" />
                                    <span className="truncate">
                                        {selectedProperty.neighborhood}
                                        {selectedProperty.city ? `, ${selectedProperty.city}` : ''}
                                    </span>
                                </p>
                            </div>
                            <span className="font-heading font-extrabold text-sm text-brand-primary shrink-0">
                                {formatCompactPrice(selectedProperty.price)}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                            <Link
                                href={`/apartments/${selectedProperty.id}`}
                                className="flex-1 py-2 px-3 rounded-xl bg-brand-primary text-white text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 whitespace-nowrap"
                            >
                                <span>View Details</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </Link>
                            <a
                                href={getWhatsAppUrl(
                                    siteConfig.whatsappNumber,
                                    `Hello Geouthpex Concept, I saw [${selectedProperty.pid}] ${selectedProperty.title} on the map and would like to make an enquiry.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                            >
                                <WhatsApp className="w-3.5 h-3.5 shrink-0" />
                                <span>WhatsApp</span>
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default PropertyMap
