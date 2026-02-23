import type { Metadata } from "next";
import Link from "next/link";
import {
    Cpu,
    Wrench,
    Droplets,
    Building,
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
    title: "Smart Home & Systems Build Services | Bakersfield Pro-Ops",
    description:
        "Smart home installation, technical infrastructure, advanced plumbing, and property management support in Bakersfield. OSHA 30 Certified. Systems build approach. Call (661) 610-9198.",
};

const services = [
    {
        icon: Cpu,
        id: "smart",
        title: "Smart Home & Office Upgrades",
        intro:
            "AI-driven automation, networking, and POS system deployment. We bring enterprise-grade reliability to your home or office infrastructure. From smart locks to complete automation ecosystems.",
        tasks: [
            "Smart lock and access control installation",
            "Wi-Fi mesh network optimization",
            "Smart thermostat and climate control",
            "Security camera and monitoring systems",
            "POS system deployment for offices",
            "Lighting automation and control",
            "Voice assistant integration",
            "System documentation and training",
        ],
        when: "Infrastructure-grade reliability from managing 250,000+ attendee event systems. 99.99% uptime mentality applied to your smart home.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Wrench,
        id: "infrastructure",
        title: "Technical Infrastructure",
        intro:
            "Structural integrity assessments, drywall repair, and flooring. Built with the same rigor as million-dollar retail operations. We don't just patch—we build systems that last.",
        tasks: [
            "Structural integrity assessments",
            "Drywall repair and texture matching",
            "Flooring installation and repair",
            "Interior framing modifications",
            "Baseboard and trim work",
            "Load-bearing evaluations",
            "Code-compliant modifications",
            "Inspection-ready documentation",
        ],
        when: "Zero failed inspection record across 50+ projects. Every build meets or exceeds code requirements.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
    {
        icon: Droplets,
        id: "plumbing",
        title: "Advanced Plumbing Solutions",
        intro:
            "Leveraging deep technical scope and former licensure. Critical systems repair with safety-first protocols. We handle the jobs that require technical expertise, not just a wrench.",
        tasks: [
            "Leak detection and pipe repair",
            "Fixture installation and upgrades",
            "Water heater connections",
            "Drain cleaning and maintenance",
            "Pressure testing and diagnostics",
            "Emergency shut-off systems",
            "Code compliance assessment",
            "System documentation",
        ],
        when: "Former Licensed Plumber (FL) with 15 years experience. Work performed within CA handyman scope per Business and Professions Code.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Building,
        id: "property",
        title: "Property Management Support",
        intro:
            "Comprehensive maintenance for multi-family and retail environments. CPM & CAM certified operational excellence. We speak property management fluently.",
        tasks: [
            "Turnover preparation and repairs",
            "Preventive maintenance programs",
            "Tenant coordination and scheduling",
            "Emergency response protocols",
            "Safety compliance inspections",
            "Detailed documentation and reporting",
            "Bulk repair coordination",
            "Vendor management support",
        ],
        when: "Certified Property Manager (CPM) and Certified Apartment Manager (CAM) credentials. Professional-grade service for your portfolio.",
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
                        OSHA 30 Certified Systems Build
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Systems Build Services
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        Four pillars of operational excellence. Technical infrastructure expertise 
                        for modern homes and offices in Bakersfield.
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
                                    <a
                                        href={PHONE_HREF}
                                        className="bg-accent hover:bg-accent-dark text-white font-bold px-6 py-2.5 rounded-lg text-sm transition shadow-lg flex items-center gap-2"
                                    >
                                        <Phone className="w-4 h-4" />
                                        Get a Fast Quote: {PHONE_NUMBER}
                                    </a>
                                    <Link
                                        href="/contact"
                                        className="flex items-center gap-2 border border-slate-300 text-slate-600 hover:text-slate-900 font-medium px-6 py-2.5 rounded-lg text-sm transition"
                                    >
                                        Submit Online
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* Bottom CTA */}
            <section className="bg-primary text-white py-14">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">Have a Complex Project?</h2>
                    <p className="text-primary-200 mb-7">
                        Send us your requirements and we&apos;ll assess if it&apos;s within our operational scope. 
                        Most infrastructure and systems challenges are.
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
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition"
                        >
                            Submit Your Project
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
