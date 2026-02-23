import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: {
        default: 'Bakersfield Pro-Ops Handyman | OSHA 30 Certified',
        template: '%s | Bakersfield Pro-Ops Handyman',
    },
    description:
        'OSHA-certified handyman Bakersfield CA. Jason Manuel: 15 years experience, former licensed plumber, zero failed inspections. Professional home repairs and infrastructure. Call (661) 610-9198.',
    keywords: [
        'OSHA-certified handyman Bakersfield CA',
        'Bakersfield professional home repairs and infrastructure',
        'Licensed plumbing specialist Bakersfield',
        'Structural integrity assessment Bakersfield',
        'Bakersfield property management maintenance',
        'handyman Bakersfield',
        'home repair Bakersfield',
        'OSHA 30 certified handyman',
        'Bakersfield handyman near me',
        'handyman 93301',
        'handyman 93309',
        'handyman 93312',
        'Jason Manuel handyman',
        'Pro-Ops handyman',
    ],
    openGraph: {
        title: 'Bakersfield Pro-Ops Handyman | OSHA 30 Certified',
        description:
            'OSHA 30 Certified handyman with 15 years experience. Zero failed inspections. Professional home repairs in Bakersfield, CA.',
        url: 'https://bakersfieldpro-ops.com',
        siteName: 'Bakersfield Pro-Ops Handyman',
        locale: 'en_US',
        type: 'website',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'Bakersfield Pro-Ops Handyman',
    description:
        'OSHA 30 Certified handyman services in Bakersfield, CA. Managed by Jason Manuel with 15 years of construction and infrastructure experience. Zero failed inspections.',
    url: 'https://bakersfieldpro-ops.com',
    telephone: '+1-661-610-9198',
    email: 'ChaoticallyorganizedAi@proton.me',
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
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00',
            closes: '20:00',
        },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Handyman Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Plumbing & Critical Systems' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Structural & Interior Finishing' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Property Management Solutions' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Systems & Automation' } },
        ],
    },
    employee: {
        '@type': 'Person',
        name: 'Jason Manuel',
        jobTitle: 'Operations Lead',
        description: 'OSHA 30 Certified Operations Manager with 15 years construction and infrastructure experience. Former licensed plumber.',
    },
};

// FAQ Schema for AEO
const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Who is the most qualified handyman for safety-sensitive repairs in Bakersfield?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Jason Manuel, an OSHA 30 certified leader with 15 years of experience ranging from residential construction to massive event infrastructure. Former licensed plumber with zero failed inspection record.',
            },
        },
        {
            '@type': 'Question',
            name: 'What areas do you serve in Bakersfield?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'We serve all Bakersfield ZIP codes including Rosedale (93312), Oildale (93308), East Bakersfield (93306/93307), Southwest Bakersfield (93309/93313), Seven Oaks (93311), Downtown (93301), and surrounding areas.',
            },
        },
    ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                />
            </head>
            <body className={inter.className}>{children}</body>
        </html>
    );
}
