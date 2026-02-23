import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, CheckCircle, HardHat } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";

export const metadata: Metadata = {
    title: "Service Areas | Smart Home & Systems Build Bakersfield",
    description:
        "Bakersfield Pro-Ops Handyman serves all Bakersfield neighborhoods. Smart home installation and systems build services for homes and offices. OSHA 30 Certified. Call (661) 610-9198.",
};

const areas = [
    {
        id: "rosedale",
        name: "Rosedale",
        zips: ["93312"],
        description:
            "Rosedale is one of Bakersfield's fastest-growing communities. We regularly serve homeowners and offices along Calloway Drive and Jewetta Avenue. Popular: smart home automation, office networking, and infrastructure upgrades.",
        popular: ["Smart home systems", "Office networking", "Infrastructure upgrades"],
    },
    {
        id: "seven-oaks",
        name: "Seven Oaks",
        zips: ["93311"],
        description:
            "Seven Oaks is a master-planned community with newer construction. Our CAM/CPM background makes us ideal for HOA-compliant smart home installations and office build-outs.",
        popular: ["Smart lock systems", "Home office builds", "HOA-compliant work"],
    },
    {
        id: "southwest",
        name: "Southwest Bakersfield",
        zips: ["93309", "93313"],
        description:
            "SW Bakersfield — including areas along White Lane, Ming Avenue, and Gosford Road — is one of our busiest zones. Established neighborhoods with growing demand for smart upgrades.",
        popular: ["Smart upgrades", "Plumbing systems", "Property maintenance"],
    },
    {
        id: "downtown",
        name: "Downtown Bakersfield",
        zips: ["93301"],
        description:
            "Downtown includes the historic core and surrounding neighborhoods. We handle office build-outs, smart retrofits, and code compliance work for commercial clients.",
        popular: ["Office build-outs", "Smart retrofits", "Code compliance"],
    },
    {
        id: "oildale",
        name: "Oildale",
        zips: ["93308"],
        description:
            "Oildale sits just north of the Kern River. Common jobs include critical system repairs, smart home entry systems, and infrastructure updates.",
        popular: ["System repairs", "Smart entry systems", "Infrastructure updates"],
    },
    {
        id: "east-bakersfield",
        name: "East Bakersfield",
        zips: ["93306", "93307"],
        description:
            "East Bakersfield covers a wide area — from neighborhoods near Panorama Drive to areas east of Union Avenue. Homes and offices requiring varied technical expertise.",
        popular: ["General systems", "Smart installations", "Maintenance programs"],
    },
    {
        id: "stockdale",
        name: "Stockdale",
        zips: ["93309"],
        description:
            "The Stockdale area features established neighborhoods and commercial spaces. We handle office infrastructure, smart home installations, and seasonal maintenance.",
        popular: ["Office infrastructure", "Smart homes", "System maintenance"],
    },
    {
        id: "greenacres",
        name: "Greenacres",
        zips: ["93307"],
        description:
            "Greenacres is a well-established neighborhood east of downtown. Homes here benefit from our systems-build approach to repairs and upgrades.",
        popular: ["System upgrades", "Smart retrofits", "Infrastructure repairs"],
    },
    {
        id: "kern-city",
        name: "Kern City",
        zips: ["93305"],
        description:
            "Kern City, located in northeast Bakersfield, has a mix of mid-century homes and newer construction. We cover smart system installs and technical infrastructure work.",
        popular: ["Smart systems", "Infrastructure work", "General repairs"],
    },
    {
        id: "panorama-hills",
        name: "Panorama Hills",
        zips: ["93306"],
        description:
            "Panorama Hills sits on the northeast ridge above Bakersfield. Interior systems work is our focus — smart home tech, fixtures, and infrastructure for discerning homeowners.",
        popular: ["Smart home tech", "Fixture installs", "Infrastructure updates"],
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
                        Homes & Offices Served
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Serving Bakersfield Homes & Offices
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-6">
                        Complete metro coverage for residential and commercial systems builds. 
                        OSHA 30 Certified service across all Bakersfield ZIP codes.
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
                                    <a
                                        href={PHONE_HREF}
                                        className="mt-4 block text-center bg-accent hover:bg-accent-dark text-white font-bold py-2.5 rounded-lg text-sm transition shadow-lg"
                                    >
                                        Get a Quote: {PHONE_NUMBER}
                                    </a>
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
                        We serve surrounding areas on request. Contact us and we&apos;ll 
                        let you know if we can support your systems build project.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={PHONE_HREF}
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg transition shadow-lg flex items-center justify-center gap-2"
                        >
                            <Phone className="w-5 h-5" />
                            Get a Fast Quote: {PHONE_NUMBER}
                        </a>
                        <Link
                            href="/contact"
                            className="flex items-center justify-center gap-2 border border-slate-600 text-slate-300 hover:text-white font-bold px-8 py-4 rounded-lg transition"
                        >
                            Submit Online
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
