import type { Metadata } from "next";
import Link from "next/link";
import {
    Droplets,
    Home,
    Building,
    Cpu,
    CheckCircle,
    Phone,
    ChevronRight,
    HardHat,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";

export const metadata: Metadata = {
    title: "OSHA-Certified Handyman Services | Bakersfield Pro-Ops",
    description:
        "Professional handyman services in Bakersfield: Plumbing & Critical Systems, Structural & Interior Finishing, Property Management Solutions, Smart Home Automation. OSHA 30 Certified. Call (661) 610-9198.",
};

const services = [
    {
        icon: Droplets,
        id: "plumbing",
        title: "Plumbing & Critical Systems",
        intro:
            "Specialized repairs leveraging years of former licensure and technical scope. From leak detection to fixture installation, we handle critical water systems with OSHA-certified safety protocols.",
        tasks: [
            "Leak detection and pipe repair",
            "Fixture installation and replacement",
            "Water heater connections",
            "Drain cleaning and maintenance",
            "Pressure testing",
            "Emergency shut-off valve installation",
            "Code compliance assessment",
            "System documentation",
        ],
        when: "Former licensed plumber (FL) with 15 years experience. Work performed within CA handyman scope per Business and Professions Code.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Home,
        id: "structural",
        title: "Structural & Interior Finishing",
        intro:
            "Expert drywall repair, flooring, and framing from a project manager who's completed 50+ homes with zero failed inspections. Structural integrity is our baseline, not a goal.",
        tasks: [
            "Drywall repair and texture matching",
            "Interior framing modifications",
            "Flooring installation and repair",
            "Baseboard and trim work",
            "Wall preparation and finishing",
            "Load-bearing assessments",
            "Code-compliant modifications",
            "Inspection-ready workmanship",
        ],
        when: "Zero failed inspection record across 50+ residential projects. We document everything for your peace of mind.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
    {
        icon: Building,
        id: "property",
        title: "Property Management Solutions",
        intro:
            "Tailored maintenance for landlords and property managers. CAM & CPM certified credentials mean we understand the unique demands of rental property maintenance.",
        tasks: [
            "Turnover preparation and repairs",
            "Preventive maintenance programs",
            "Tenant coordination",
            "Emergency response",
            "Safety compliance checks",
            "Documentation and reporting",
            "Bulk repair coordination",
            "Vendor management support",
        ],
        when: "Certified Apartment Manager (CAM) and Certified Property Manager (CPM) credentials. We speak property management.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Cpu,
        id: "smart",
        title: "Smart Systems & Automation",
        intro:
            "Modernizing homes via Chaotically Organized AI. Smart locks, thermostats, Wi-Fi optimization, and home automation that actually works—installed with infrastructure-grade precision.",
        tasks: [
            "Smart lock installation",
            "Thermostat setup and calibration",
            "Wi-Fi mesh network optimization",
            "Security camera installation",
            "Smart lighting systems",
            "Home automation hubs",
            "Device integration",
            "User training and documentation",
        ],
        when: "Technical infrastructure experience from managing 250,000+ attendee event systems. Enterprise-grade reliability for your home.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
];

export default function ServicesPage() {
    return (
        <>
            <Navigation />

            {/* Hero */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-4">
                        <HardHat className="w-4 h-4" />
                        OSHA 30 Certified Operations
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Core Competencies
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        Four pillars of operational excellence built over 15 years of construction, 
                        infrastructure, and property management experience.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {services.map(({ id, title }) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full transition"
                            >
                                {title.split(" ")[0]}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Sections */}
            <div className="py-4 bg-base">
                {services.map(({ icon: Icon, id, title, intro, tasks, when, accent, iconBg }) => (
                    <section key={id} id={id} className="py-14 sm:py-16 scroll-mt-20">
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className={`rounded-2xl border p-8 sm:p-10 ${accent}`}>
                                <div className="flex items-start gap-5 mb-6">
                                    <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{title}</h2>
                                        <p className="text-slate-600 leading-relaxed">{intro}</p>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 mb-6">
                                    {tasks.map((task) => (
                                        <div key={task} className="flex items-start gap-2.5 py-1.5 border-b border-slate-200/50 last:border-0">
                                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700">{task}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white rounded-lg px-4 py-3 border border-slate-200 flex items-start gap-2.5">
                                    <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                    <p className="text-sm text-slate-600 italic">{when}</p>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    <Link
                                        href="/contact"
                                        className="bg-accent hover:bg-accent-dark text-white font-bold px-6 py-2.5 rounded-lg text-sm transition shadow-lg"
                                    >
                                        Book This Service →
                                    </Link>
                                    <a
                                        href={PHONE_HREF}
                                        className="flex items-center gap-2 border border-slate-300 text-slate-600 hover:text-slate-900 font-medium px-6 py-2.5 rounded-lg text-sm transition"
                                    >
                                        <Phone className="w-4 h-4" />
                                        Call to Discuss
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* Bottom CTA */}
            <section className="bg-primary text-white py-14">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">Have a Unique Project?</h2>
                    <p className="text-primary-200 mb-7">
                        Send us a description or photos and we&apos;ll assess if it&apos;s within our operational scope. 
                        Most infrastructure and repair challenges are.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg transition shadow-lg"
                        >
                            Submit Your Project →
                        </Link>
                        <a
                            href={PHONE_HREF}
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition"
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
