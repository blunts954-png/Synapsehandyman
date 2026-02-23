import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, CheckCircle, HardHat } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";

export const metadata: Metadata = {
    title: "Service Areas | Bakersfield Pro-Ops Handyman Coverage",
    description:
        "Bakersfield Pro-Ops Handyman serves all Bakersfield neighborhoods: Rosedale, Seven Oaks, Southwest Bakersfield, Downtown, Oildale, and more. OSHA 30 Certified. No travel fees within metro.",
};

const areas = [
    {
        id: "rosedale",
        name: "Rosedale",
        zips: ["93312"],
        description:
            "Rosedale is one of Bakersfield's fastest-growing communities in the northwest. We regularly serve homeowners along Calloway Drive and Jewetta Avenue. Common projects: smart home installs, fixture upgrades, and structural repairs in newer construction.",
        popular: ["Smart home automation", "Fixture installation", "Drywall finishing"],
    },
    {
        id: "seven-oaks",
        name: "Seven Oaks",
        zips: ["93311"],
        description:
            "Seven Oaks is a master-planned community with newer construction homes that often need finishing touches. Our CAM/CPM background makes us ideal for HOA-compliant exterior work and interior upgrades.",
        popular: ["Smart lock installation", "TV mounting with cable management", "HOA-compliant repairs"],
    },
    {
        id: "southwest",
        name: "Southwest Bakersfield",
        zips: ["93309", "93313"],
        description:
            "SW Bakersfield — including areas along White Lane, Ming Avenue, and Gosford Road — is one of our busiest zones. Lots of established neighborhoods with homes due for professional maintenance and system upgrades.",
        popular: ["Plumbing repairs", "Property management maintenance", "System upgrades"],
    },
    {
        id: "downtown",
        name: "Downtown Bakersfield",
        zips: ["93301"],
        description:
            "Downtown includes the historic core and surrounding older neighborhoods. Older homes have character — and maintenance needs. We handle structural repairs, fixture updates, and code compliance work.",
        popular: ["Structural repairs", "Fixture updates", "Code compliance work"],
    },
    {
        id: "oildale",
        name: "Oildale",
        zips: ["93308"],
        description:
            "Oildale sits just north of the Kern River with a mix of older homes and well-kept ranchers. Common jobs: door alignment on older frames, weatherstripping, and critical system repairs.",
        popular: ["Door and hardware fixes", "Weatherstripping", "Plumbing repairs"],
    },
    {
        id: "east-bakersfield",
        name: "East Bakersfield",
        zips: ["93306", "93307"],
        description:
            "East Bakersfield covers a wide swath — from neighborhoods near Panorama Drive down through areas east of Union Avenue. Homes range from post-war bungalows to 1980s tract homes requiring varied expertise.",
        popular: ["General punch lists", "Drywall patching", "Home maintenance packages"],
    },
    {
        id: "stockdale",
        name: "Stockdale",
        zips: ["93309"],
        description:
            "The Stockdale area along Stockdale Highway features established neighborhoods with mature trees and larger lots. We handle outdoor maintenance, interior repairs, and seasonal punch lists throughout this corridor.",
        popular: ["Outdoor maintenance", "Interior repairs", "Seasonal punch lists"],
    },
    {
        id: "greenacres",
        name: "Greenacres",
        zips: ["93307"],
        description:
            "Greenacres is a well-established neighborhood east of downtown with a tight-knit community feel. Homes here often need the standard list: cabinet hardware, door fixes, drywall patches, and fixture upgrades.",
        popular: ["Cabinet hardware", "Door fixes", "Drywall patches"],
    },
    {
        id: "kern-city",
        name: "Kern City",
        zips: ["93305"],
        description:
            "Kern City, located in northeast Bakersfield near the river, has a mix of mid-century homes and more recent construction. We cover repair and maintenance tasks including bathroom re-caulking and system checks.",
        popular: ["Bathroom repairs", "System maintenance", "General repairs"],
    },
    {
        id: "panorama-hills",
        name: "Panorama Hills",
        zips: ["93306"],
        description:
            "Panorama Hills sits on the northeast ridge above Bakersfield with scenic views. Interior handyman work is our focus here — drywall, fixtures, doors, and punch lists for homeowners who want reliable help.",
        popular: ["Interior punch lists", "Fixture installs", "Drywall repairs"],
    },
];

export default function ServiceAreasPage() {
    return (
        <>
            <Navigation />

            {/* Hero */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-4">
                        <HardHat className="w-4 h-4" />
                        Complete Metro Coverage
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Serving All of Bakersfield
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-6">
                        No travel fees within Bakersfield metro. OSHA 30 Certified handyman services 
                        from Rosedale to Panorama Hills.
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {areas.map(({ id, name, zips }) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full transition"
                            >
                                {name} {zips[0]}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Area Sections */}
            <div className="bg-base">
                {areas.map(({ id, name, zips, description, popular }, idx) => (
                    <section
                        key={id}
                        id={id}
                        className={`py-12 sm:py-14 scroll-mt-20 ${idx % 2 === 0 ? "bg-white" : "bg-base"}`}
                    >
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid sm:grid-cols-3 gap-8 items-start">
                                <div className="sm:col-span-2">
                                    <div className="flex items-center gap-3 mb-3">
                                        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                                        <h2 className="text-2xl font-bold text-slate-900">{name}</h2>
                                        <div className="flex gap-1.5">
                                            {zips.map((z) => (
                                                <span key={z} className="text-xs bg-primary/10 text-primary font-semibold px-2.5 py-1 rounded-full">
                                                    {z}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
                                </div>
                                <div className="bg-secondary border border-secondary-dark rounded-xl p-5">
                                    <h3 className="font-bold text-slate-800 text-sm mb-3">Popular in {name}:</h3>
                                    <ul className="space-y-2">
                                        {popular.map((item) => (
                                            <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                                                <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/contact"
                                        className="mt-4 block text-center bg-accent hover:bg-accent-dark text-white font-bold py-2.5 rounded-lg text-sm transition shadow-lg"
                                    >
                                        Book in {name} →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* Not Listed CTA */}
            <section className="bg-primary-dark text-white py-14">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-3">Don&apos;t See Your Neighborhood?</h2>
                    <p className="text-slate-400 mb-7 text-sm">
                        We occasionally serve surrounding areas on request. Contact us and we&apos;ll 
                        let you know if we can make it work.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg transition shadow-lg"
                        >
                            Request Service →
                        </Link>
                        <a
                            href={PHONE_HREF}
                            className="flex items-center justify-center gap-2 border border-slate-600 text-slate-300 hover:text-white font-bold px-8 py-4 rounded-lg transition"
                        >
                            <Phone className="w-5 h-5" />
                            {PHONE_NUMBER}
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
