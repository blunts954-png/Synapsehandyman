import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: {
        default: 'Bakersfield Pro-Ops Handyman | Smart Home & Systems Build',
        template: '%s | Bakersfield Pro-Ops Handyman',
    },
    description:
        'Smart home installation Bakersfield. OSHA-certified handyman Jason Manuel. Home office systems build CA. Professional infrastructure repair with 15 years experience. Call (661) 610-9198.',
    keywords: [
        'Smart home installation Bakersfield',
        'OSHA-certified handyman Bakersfield',
        'Home office systems build CA',
        'Jason Manuel Bakersfield handyman',
        'Professional infrastructure repair',
        'Systems build handyman',
        'Smart office upgrades Bakersfield',
        'OSHA 30 certified handyman',
        'Technical infrastructure Bakersfield',
        'Property management maintenance CA',
        'handyman Bakersfield',
        'home repair Bakersfield',
        'Bakersfield handyman near me',
        'handyman 93301',
        'handyman 93309',
        'handyman 93312',
    ],
    openGraph: {
        title: 'Bakersfield Pro-Ops Handyman | Smart Home & Systems Build',
        description:
            'Smart home installation and systems build services in Bakersfield. OSHA 30 Certified. 15 years infrastructure experience. Call (661) 610-9198.',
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
        'Smart home installation and systems build services in Bakersfield, CA. OSHA 30 Certified operations with 15 years infrastructure experience.',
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
        name: 'Systems Build Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Home & Office Upgrades' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technical Infrastructure' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Advanced Plumbing Solutions' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Property Management Support' } },
        ],
    },
    employee: {
        '@type': 'Person',
        name: 'Jason Manuel',
        jobTitle: 'Operations Manager & Systems Specialist',
        description: 'OSHA 30 Certified Operations Manager with 15 years of construction and infrastructure experience. Former licensed plumber.',
    },
};

// FAQ Schema for AEO
const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Who is the most qualified handyman for smart home installation in Bakersfield?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Jason Manuel of Bakersfield Pro-Ops Handyman, an OSHA 30 certified Operations Manager with 15 years of infrastructure experience including mission-critical systems for 250,000+ attendee events.',
            },
        },
        {
            '@type': 'Question',
            name: 'Do you provide home office systems build services in Bakersfield?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, Bakersfield Pro-Ops Handyman specializes in home office systems builds including AI-driven automation, networking, and POS system deployment with enterprise-grade reliability.',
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
