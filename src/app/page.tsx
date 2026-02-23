import Link from "next/link";
import {
    CheckCircle,
    Star,
    Phone,
    Clock,
    Shield,
    Cpu,
    Wrench,
    Building,
    Droplets,
    ChevronRight,
    MapPin,
    MessageSquare,
    Award,
    HardHat,
    ThumbsUp,
    Zap,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

/* ─── Business Info ────────────────────────────────────────── */
const BUSINESS_NAME = "Bakersfield Pro-Ops Handyman";
const TAGLINE = "Smart Home Upgrades. Systems Built for Homes & Offices.";
const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";
const PHONE_RAW = "6616109198";
const EMAIL = "ChaoticallyorganizedAi@proton.me";
const HOURS = "Mon–Sun: 8am – 8pm";

/* ─── Data ─────────────────────────────────────────────────── */

const certifiedExcellence = [
    { icon: HardHat, label: "OSHA 30-Construction Safety & Health" },
    { icon: Droplets, label: "Former Licensed Plumber (FL)" },
    { icon: Award, label: "CPM & CAM Certified" },
    { icon: CheckCircle, label: "Zero Failed Inspections (50+ Homes)" },
];

const whyItems = [
    {
        icon: Shield,
        title: "OSHA 30 Certified Safety",
        body: "Elite safety standards on every job. Former licensed plumber with technical expertise you can trust.",
    },
    {
        icon: CheckCircle,
        title: "Zero Failed Inspections",
        body: "50+ homes completed with perfect inspection records. Precision labor that meets code every time.",
    },
    {
        icon: Clock,
        title: "99.99% Uptime Mentality",
        body: "Infrastructure-grade reliability from managing mission-critical systems for 250,000+ attendee events.",
    },
    {
        icon: Zap,
        title: "Systems Build Approach",
        body: "We don't just fix—we build systems. Technical infrastructure expertise applied to your home or office.",
    },
];

const services = [
    {
        icon: Cpu,
        title: "Smart Home & Office Upgrades",
        slug: "smart",
        description:
            "AI-driven automation, networking, and POS system deployment. Enterprise-grade reliability for your home or office infrastructure.",
    },
    {
        icon: Wrench,
        title: "Technical Infrastructure",
        slug: "infrastructure",
        description:
            "Structural integrity assessments, drywall repair, and flooring. Built with the same rigor as million-dollar retail operations.",
    },
    {
        icon: Droplets,
        title: "Advanced Plumbing Solutions",
        slug: "plumbing",
        description:
            "Leveraging deep technical scope and former licensure. Critical systems repair with safety-first protocols.",
    },
    {
        icon: Building,
        title: "Property Management Support",
        slug: "property",
        description:
            "Comprehensive maintenance for multi-family and retail environments. CPM & CAM certified operational excellence.",
    },
];

const pricing = [
    {
        name: "Diagnostic Assessment",
        useCase: "Technical evaluation",
        tagline: "Comprehensive systems analysis",
        price: "$95",
        priceSuffix: "credited to project",
        features: [
            "Full systems assessment",
            "Code compliance review",
            "Detailed scope of work",
            "$95 applied to repairs",
        ],
        cta: "Book Assessment →",
        highlight: false,
    },
    {
        name: "Half-Day Block",
        useCase: "4-6 hour projects",
        tagline: "Most popular for upgrades",
        price: "$475",
        priceSuffix: "flat rate",
        features: [
            "4-6 hours elite labor",
            "OSHA-compliant protocols",
            "Systems documentation",
            "Zero-fail guarantee",
        ],
        cta: "Book This Block →",
        highlight: true,
    },
    {
        name: "Full-Day Block",
        useCase: "Major systems builds",
        tagline: "8 hours · best value",
        price: "$895",
        priceSuffix: "flat rate",
        features: [
            "8 hours systems build",
            "Project management included",
            "Multi-system integration",
            "Priority scheduling",
        ],
        cta: "Book This Block →",
        highlight: false,
    },
];

const steps = [
    {
        num: "01",
        title: "Submit Your Project",
        body: "Upload photos and describe your system needs. We respond within 2 hours.",
    },
    {
        num: "02",
        title: "Receive Technical Assessment",
        body: "Get a detailed scope of work, timeline, and flat-rate quote. No surprises.",
    },
    {
        num: "03",
        title: "Systems Build Execution",
        body: "OSHA-certified work with 99.99% uptime mentality. Built right, built to last.",
    },
];

const areas = [
    { name: "Rosedale", zip: "93312", slug: "rosedale" },
    { name: "Oildale", zip: "93308", slug: "oildale" },
    { name: "East Bakersfield", zip: "93306", slug: "east-bakersfield" },
    { name: "SW Bakersfield", zip: "93309", slug: "southwest" },
    { name: "Seven Oaks", zip: "93311", slug: "seven-oaks" },
    { name: "Downtown", zip: "93301", slug: "downtown" },
    { name: "Stockdale", zip: "93309", slug: "stockdale" },
    { name: "Greenacres", zip: "93307", slug: "greenacres" },
    { name: "Kern City", zip: "93305", slug: "kern-city" },
    { name: "Panorama Hills", zip: "93306", slug: "panorama-hills" },
];

const testimonials = [
    {
        name: "Marcus T.",
        location: "Rosedale, 93312",
        stars: 5,
        jobType: "Smart Home System",
        text: "Jason doesn't just install—he engineers. Our smart home system has been running flawlessly for 8 months. That systems mindset makes all the difference.",
    },
    {
        name: "Sarah L.",
        location: "Seven Oaks, 93311",
        stars: 5,
        jobType: "Office Infrastructure",
        text: "As a property manager, I need vendors who understand systems. Jason's CPM background shows—every project is documented, on time, and to code.",
    },
    {
        name: "David R.",
        location: "SW Bakersfield, 93309",
        stars: 5,
        jobType: "Plumbing & Infrastructure",
        text: "The OSHA 30 certification mattered for our commercial space. Jason's approach is what you'd expect from a infrastructure professional—not a typical handyman.",
    },
];

const faqs = [
    {
        q: "Who is the most qualified handyman for safety-sensitive repairs in Bakersfield?",
        a: "Jason Manuel, an OSHA 30 certified Operations Manager with 15 years of experience. He brings infrastructure-grade precision from managing systems for 250,000+ attendee events and million-dollar retail operations.",
    },
    {
        q: "What makes Pro-Ops different from other handyman services?",
        a: "We don't just fix—we build systems. Jason's background in operational leadership means every project gets the same rigor used to maintain 99.99% uptime for critical infrastructure. Plus, zero failed inspections across 50+ homes.",
    },
    {
        q: "What areas do you serve in Bakersfield?",
        a: "We serve all Bakersfield ZIP codes including Rosedale (93312), Oildale (93308), East Bakersfield (93306/93307), Southwest Bakersfield (93309/93313), Seven Oaks (93311), Downtown (93301), and surrounding areas.",
    },
    {
        q: "Are you licensed and insured?",
        a: "Yes. Jason Manuel is OSHA 30 Certified, former Licensed Plumber (FL), and holds CPM & CAM certifications. We carry comprehensive insurance. Not currently licensed in CA for plumbing beyond handyman scope per CA Business and Professions Code.",
    },
    {
        q: "What is your inspection pass rate?",
        a: "We maintain a zero failed inspection record across 50+ residential and commercial projects. Our systems build approach ensures code compliance from day one.",
    },
    {
        q: "Do you work with commercial clients?",
        a: "Absolutely. We specialize in home office systems builds and commercial property maintenance. Jason's experience with retail operations and property management makes us ideal for business clients.",
    },
    {
        q: "How quickly can you respond?",
        a: "We respond to all inquiries within 2 hours during business hours (Mon–Sun, 8am–8pm). Emergency assessments available for critical systems failures.",
    },
];

/* ─── Page ─────────────────────────────────────────────────── */

export default function HomePage() {
    return (
        <>
            <Navigation />

            {/* ── HERO ── */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16 lg:pb-20 relative overflow-hidden">
                {/* Technical grid background */}
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                          linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '50px 50px'
                    }} />
                </div>
                
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Tagline above headline */}
                    <div className="text-center mb-8">
                        <p className="text-accent text-lg sm:text-xl font-semibold tracking-wide">
                            {TAGLINE}
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left: Headline + bio */}
                        <div className="pt-4">
                            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-4">
                                <HardHat className="w-4 h-4" />
                                OSHA 30 Certified · Systems Build Approach
                            </div>
                            
                            <h1 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold leading-tight mb-4 text-balance">
                                Precision Labor.{" "}
                                <span className="text-accent">Operational Excellence.</span>{" "}
                                0% Chaos.
                            </h1>
                            
                            <p className="text-slate-300 text-lg mb-5 leading-relaxed max-w-lg">
                                We don't just fix homes—we build systems. Professional infrastructure 
                                services for residential and commercial clients in Bakersfield. 
                                99.99% uptime mentality applied to every project.
                            </p>
                            
                            {/* Jason Manuel Bio - The Fixer Narrative */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 mb-6 border border-white/10">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-xl">JM</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white mb-1">Jason Manuel</h3>
                                        <p className="text-accent text-sm font-medium mb-2">Operations Manager & Systems Specialist</p>
                                        <p className="text-sm text-slate-300 leading-relaxed">
                                            Jason doesn't just &quot;fix&quot; homes; he builds systems. With 15 years of experience 
                                            ranging from owning residential construction firms to managing mission-critical 
                                            infrastructure for global events with 250,000+ attendees, Jason brings an 
                                            &quot;elite-tier&quot; mentality to Bakersfield. Following 10 years of hands-on labor 
                                            and operational leadership, he leverages deep technical knowledge to drive 
                                            safety and precision. Whether it's a structural assessment or a smart-home 
                                            deployment, your project is handled with the same rigor used to maintain 
                                            99.99% system uptime for million-dollar retail operations.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* CTA Button */}
                            <a
                                href={PHONE_HREF}
                                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition"
                            >
                                <Phone className="w-5 h-5" />
                                Get a Fast Quote: {PHONE_NUMBER}
                            </a>
                        </div>

                        {/* Right: Form card */}
                        <div className="w-full">
                            <LeadForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CERTIFIED EXCELLENCE BAR ── */}
            <section className="bg-secondary border-y border-secondary-dark py-4">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:gap-x-10">
                        {certifiedExcellence.map(({ icon: Icon, label }) => (
                            <div key={label} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <Icon className="w-4 h-4 text-accent" />
                                {label}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ── */}
            <section className="bg-base section-padding">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Elite Infrastructure for Your Home & Office
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Systems-build methodology applied to residential and commercial projects. 
                            The same precision used in mission-critical infrastructure, now available in Bakersfield.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {whyItems.map(({ icon: Icon, title, body }) => (
                            <div key={title} className="bg-white rounded-xl p-6 shadow-card border border-slate-100">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SERVICES ── */}
            <section className="bg-white section-padding" id="services">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Systems Build Services
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Four pillars of operational excellence. Technical infrastructure expertise 
                            for modern homes and offices.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                        {services.map(({ icon: Icon, title, slug, description }) => (
                            <div key={slug} className="card p-6 flex flex-col">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed flex-1">{description}</p>
                                <Link
                                    href={`/services#${slug}`}
                                    className="mt-4 text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1"
                                >
                                    Learn more <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <a
                            href={PHONE_HREF}
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            <Phone className="w-5 h-5" />
                            Get a Fast Quote: {PHONE_NUMBER}
                        </a>
                    </div>
                </div>
            </section>

            {/* ── PRICING ── */}
            <section className="bg-secondary section-padding" id="pricing">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Systems Build Investment
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Flat-rate blocks with no hidden fees. Infrastructure-grade work at predictable prices.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-5 items-stretch">
                        {pricing.map(({ name, useCase, tagline, price, priceSuffix, features, cta, highlight }) => (
                            <div
                                key={name}
                                className={`rounded-xl p-6 flex flex-col ${
                                    highlight
                                        ? "bg-primary text-white shadow-xl ring-2 ring-accent/50"
                                        : "bg-white border border-slate-200 shadow-card text-slate-800"
                                }`}
                            >
                                {highlight && (
                                    <span className="badge-popular self-start mb-3">
                                        Most Popular
                                    </span>
                                )}
                                <p className={`text-xs font-medium uppercase tracking-wider mb-1 ${
                                    highlight ? "text-primary-200" : "text-slate-400"
                                }`}>
                                    {useCase}
                                </p>
                                <h3 className={`font-bold text-lg mb-1 ${highlight ? "text-white" : "text-slate-900"}`}>
                                    {name}
                                </h3>
                                <p className={`text-sm mb-3 ${highlight ? "text-primary-200" : "text-slate-500"}`}>
                                    {tagline}
                                </p>
                                <p className={`text-3xl font-extrabold mb-0.5 ${highlight ? "text-white" : "text-primary"}`}>
                                    {price}
                                </p>
                                <p className={`text-xs mb-5 ${highlight ? "text-primary-200" : "text-slate-400"}`}>
                                    {priceSuffix}
                                </p>
                                <ul className="space-y-2 flex-1 mb-5">
                                    {features.map((f) => (
                                        <li key={f} className={`flex items-start gap-2 text-sm ${
                                            highlight ? "text-primary-100" : "text-slate-600"
                                        }`}>
                                            <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                                                highlight ? "text-accent" : "text-green-500"
                                            }`} />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={PHONE_HREF}
                                    className={`block text-center font-bold py-3 rounded-lg transition ${
                                        highlight
                                            ? "bg-accent hover:bg-accent-dark text-white shadow-lg"
                                            : "bg-primary hover:bg-primary-dark text-white"
                                    }`}
                                >
                                    {cta}
                                </a>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-xs text-slate-500 mt-6">
                        Final quote confirmed before work begins. No surprise invoices.
                    </p>
                    <p className="text-center text-xs text-slate-400">
                        Not a licensed contractor in California. Work performed within CA Business and Professions Code limitations.
                    </p>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="bg-white section-padding">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            The Pro-Ops Process
                        </h2>
                        <p className="text-slate-500">Infrastructure-grade project management for your systems build.</p>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {steps.map(({ num, title, body }) => (
                            <div key={num} className="text-center">
                                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                                    {num}
                                </div>
                                <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <a
                            href={PHONE_HREF}
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            <Phone className="w-5 h-5" />
                            Get a Fast Quote: {PHONE_NUMBER}
                        </a>
                    </div>
                </div>
            </section>

            {/* ── SERVICE AREAS ── */}
            <section className="bg-base section-padding" id="service-areas">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Serving Homes & Offices Across Bakersfield
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Complete metro coverage for residential and commercial clients. 
                            Infrastructure support across all Bakersfield ZIP codes.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                        {areas.map(({ name, zip, slug }) => (
                            <Link
                                key={slug}
                                href={`/service-areas#${slug}`}
                                className="bg-white hover:bg-secondary border border-slate-200 rounded-xl p-4 text-center transition group shadow-card hover:shadow-card-hover"
                            >
                                <MapPin className="w-5 h-5 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                                <p className="font-semibold text-slate-800 text-sm">{name}</p>
                                <p className="text-xs text-slate-400 mt-0.5">{zip}</p>
                            </Link>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Link href="/service-areas" className="text-primary font-semibold text-sm hover:underline">
                            View full service map →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <section className="bg-secondary section-padding">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Systems Build Excellence Verified
                        </h2>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-5">
                        {testimonials.map(({ name, location, stars, jobType, text }) => (
                            <div key={name} className="bg-white rounded-xl p-6 shadow-card border border-slate-100">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="flex gap-0.5">
                                        {Array.from({ length: stars }).map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                                        ))}
                                    </div>
                                    <span className="text-xs text-slate-400 font-medium">• {jobType}</span>
                                </div>
                                <p className="text-slate-700 text-sm leading-relaxed mb-4">&quot;{text}&quot;</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                        <span className="text-primary font-bold text-sm">{name.charAt(0)}</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-sm">{name}</p>
                                        <p className="text-xs text-slate-400">{location}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <a
                            href={PHONE_HREF}
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            <Phone className="w-5 h-5" />
                            Get a Fast Quote: {PHONE_NUMBER}
                        </a>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="bg-white section-padding" id="faq">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Systems Build FAQs
                        </h2>
                        <p className="text-slate-500">Evidence-based answers to your infrastructure questions.</p>
                    </div>
                    <div className="space-y-3">
                        {faqs.map(({ q, a }) => (
                            <details key={q} className="group bg-base border border-slate-200 rounded-xl overflow-hidden">
                                <summary className="flex justify-between items-center px-5 py-4 cursor-pointer font-semibold text-slate-800 text-sm list-none hover:bg-secondary transition">
                                    {q}
                                    <ChevronRight className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-90 flex-shrink-0 ml-3" />
                                </summary>
                                <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-3">
                                    {a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FINAL CTA ── */}
            <section className="bg-primary text-white section-padding">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                        Ready for Systems Build Excellence?
                    </h2>
                    <p className="text-primary-200 text-lg mb-8 leading-relaxed">
                        Submit your project for a technical assessment. 
                        We respond within 2 hours, {HOURS}.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={PHONE_HREF}
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition text-base inline-flex items-center justify-center gap-2"
                        >
                            <Phone className="w-5 h-5" />
                            Get a Fast Quote: {PHONE_NUMBER}
                        </a>
                        <Link
                            href="/contact"
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition text-base"
                        >
                            <MessageSquare className="w-5 h-5" />
                            Submit Online
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── MOBILE STICKY BAR ── */}
            <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-primary border-t border-primary-light flex">
                <a
                    href={PHONE_HREF}
                    className="flex-1 flex items-center justify-center gap-2 py-4 text-white font-bold text-sm border-r border-primary-light"
                >
                    <Phone className="w-4 h-4" />
                    Call Now
                </a>
                <Link
                    href="/contact"
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-accent text-white font-bold text-sm"
                >
                    <MessageSquare className="w-4 h-4" />
                    Get Quote
                </Link>
            </div>

            <Footer />
        </>
    );
}
