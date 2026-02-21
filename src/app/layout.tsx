import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: {
        default: 'Synapse Handyman Service | Bakersfield, CA',
        template: '%s | Synapse Handyman Service',
    },
    description:
        'Fast, reliable handyman in Bakersfield, CA. Half-day & full-day bookings, transparent pricing, same-day response. Serving Rosedale, Oildale, East Bakersfield, Southwest Bakersfield, and more. Call (661) 555-0100.',
    keywords: [
        'handyman Bakersfield',
        'handyman services Bakersfield CA',
        'home repair Bakersfield',
        'Bakersfield handyman near me',
        'local handyman Bakersfield',
        'handyman 93301',
        'handyman 93309',
        'handyman 93312',
    ],
    openGraph: {
        title: 'Synapse Handyman Service | Bakersfield, CA',
        description:
            'Reliable handyman in Bakersfield, CA. Half-day & full-day bookings. Transparent pricing. Same-day response.',
        url: 'https://synapsehandyman.com',
        siteName: 'Synapse Handyman Service',
        locale: 'en_US',
        type: 'website',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'Synapse Handyman Service',
    description:
        'Reliable handyman services in Bakersfield, CA. Half-day and full-day bookings, transparent pricing, same-day response.',
    url: 'https://synapsehandyman.com',
    telephone: '+1-661-555-0100',
    email: 'hello@synapsehandyman.com',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Bakersfield',
        addressLocality: 'Bakersfield',
        addressRegion: 'CA',
        postalCode: '93301',
        addressCountry: 'US',
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: 35.3733,
        longitude: -119.0187,
    },
    areaServed: [
        { '@type': 'City', name: 'Bakersfield' },
        { '@type': 'Neighborhood', name: 'Rosedale' },
        { '@type': 'Neighborhood', name: 'Oildale' },
        { '@type': 'Neighborhood', name: 'East Bakersfield' },
        { '@type': 'Neighborhood', name: 'Southwest Bakersfield' },
        { '@type': 'Neighborhood', name: 'Seven Oaks' },
        { '@type': 'Neighborhood', name: 'Stockdale' },
        { '@type': 'Neighborhood', name: 'Greenacres' },
    ],
    priceRange: '$$',
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '07:00',
            closes: '18:00',
        },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Handyman Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'General Home Repairs & Punch Lists' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Door & Hardware Repair' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Drywall Patching & Paint Touch-Ups' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fixture Installation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'TV Mounting & Light Carpentry' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Maintenance & Caulking' } },
        ],
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className={inter.className}>{children}</body>
        </html>
    );
}
