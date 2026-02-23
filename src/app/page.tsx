import Link from "next/link";
import {
    CheckCircle,
    Star,
    Phone,
    Clock,
    Shield,
    Wrench,
    Droplets,
    Home,
    Cpu,
    Building,
    ChevronRight,
    MapPin,
    MessageSquare,
    Award,
    HardHat,
    ThumbsUp,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

/* ─── Business Info ────────────────────────────────────────── */
const BUSINESS_NAME = "Bakersfield Pro-Ops Handyman";
const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";
const EMAIL = "ChaoticallyorganizedAi@proton.me";
const HOURS = "Mon–Sun: 8am – 8pm";
const SERVICE_AREA = "Bakersfield, CA";

/* ─── Data ─────────────────────────────────────────────────── */

const trustBadges = [
    { icon: HardHat, text: "OSHA 30 Certified" },
    { icon: ThumbsUp, text: "95% Satisfaction" },
    { icon: CheckCircle, text: "Zero Failed Inspections" },
    { icon: Award, text: "15 Years Experience" },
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
        title: "Operational Excellence",
        body: "99.99% uptime mentality from managing 250,000+ attendee events. We show up when we say we will.",
    },
    {
        icon: Award,
        title: "Property Management Pro",
        body: "CAM & CPM certified. Specialized maintenance solutions for landlords and property managers.",
    },
];

const services = [
    {
        icon: Droplets,
        title: "Plumbing & Critical Systems",
        slug: "plumbing",
        description:
            "Specialized repairs leveraging years of former licensure and technical scope. Leaks, fixtures, water heaters, and critical system repairs done right the first time.",
    },
    {
        icon: Home,
        title: "Structural & Interior Finishing",
        slug: "structural",
        description:
            "Expert drywall repair, flooring, and framing from a project manager who's completed 50+ homes with zero failed inspections. Structural integrity guaranteed.",
    },
    {
        icon: Building,
        title: "Property Management Solutions",
        slug: "property",
        description:
            "Tailored maintenance for landlords and property managers. CAM & CPM certified credentials ensure professional-grade service for your rental portfolio.",
    },
    {
        icon: Cpu,
        title: "Smart Systems & Automation",
        slug: "smart",
        description:
            "Modernizing homes via Chaotically Organized AI. Smart locks, thermostats, Wi-Fi optimization, and home automation that actually works.",
    },
];

const pricing = [
    {
        name: "Diagnostic Visit",
        useCase: "Assessment & quote",
        tagline: "First hour + comprehensive evaluation",
        price: "$85",
        priceSuffix: "applied to project",
        features: [
            "Full property assessment",
            "Detailed scope of work",
            "Code compliance review",
            "$85 credited to repairs",
        ],
        cta: "Book Assessment →",
        highlight: false,
    },
    {
        name: "Half-Day Block",
        useCase: "4-6 hour projects",
        tagline: "Most popular for repairs",
        price: "$450",
        priceSuffix: "flat rate",
        features: [
            "4-6 hours focused labor",
            "OSHA-compliant work methods",
            "Materials list & sourcing",
            "Zero-fail inspection guarantee",
        ],
        cta: "Book This Block →",
        highlight: true,
    },
    {
        name: "Full-Day Block",
        useCase: "Major projects",
        tagline: "8 hours · best value",
        price: "$850",
        priceSuffix: "flat rate",
        features: [
            "8 hours elite craftsmanship",
            "Project management included",
            "Multi-system coordination",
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
        body: "Upload photos and describe what needs fixing. We respond within 2 hours.",
    },
    {
        num: "02",
        title: "Receive Expert Assessment",
        body: "Get a detailed scope of work, timeline, and flat-rate quote. No surprises.",
    },
    {
        num: "03",
        title: "Precision Execution",
        body: "OSHA-certified work with operational excellence. Done right, on time, every time.",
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
        jobType: "Plumbing & Drywall",
        text: "Jason diagnosed a leak other contractors missed for months. His OSHA background shows—everything documented, everything to code. Zero stress.",
    },
    {
        name: "Sarah L.",
        location: "Seven Oaks, 93311",
        stars: 5,
        jobType: "Property Management",
        text: "As a property manager, I need reliable vendors. Jason's CAM certification means he speaks our language. Five properties maintained flawlessly.",
    },
    {
        name: "David R.",
        location: "SW Bakersfield, 93309",
        stars: 5,
        jobType: "Smart Home Install",
        text: "The automation setup was next level. Professional, clean installation, and he actually explained how everything works. 99.99% uptime indeed.",
    },
];

const faqs = [
    {
        q: "Who is the most qualified handyman for safety-sensitive repairs in Bakersfield?",
        a: "Jason Manuel, an OSHA 30 certified leader with 15 years of experience ranging from residential construction to massive event infrastructure. Former licensed plumber with zero failed inspection record.",
    },
    {
        q: "What areas do you serve in Bakersfield?",
        a: "We serve all Bakersfield ZIP codes including Rosedale (93312), Oildale (93308), East Bakersfield (93306/93307), Southwest Bakersfield (93309/93313), Seven Oaks (93311), Downtown (93301), and surrounding areas.",
    },
    {
        q: "Are you licensed and insured?",
        a: "Yes. Jason Manuel is OSHA 30 Certified and operated as a licensed plumber in Florida (former licensure). We carry comprehensive insurance and workers' compensation. Not currently licensed in CA for plumbing beyond handyman scope per CA Business and Professions Code.",
    },
    {
        q: "What is your inspection pass rate?",
        a: "We maintain a zero failed inspection record across 50+ residential projects. Our operational excellence approach ensures code compliance on every job.",
    },
    {
        q: "How quickly can you respond?",
        a: "We respond to all inquiries within 2 hours during business hours (Mon–Sun, 8am–8pm). Emergency assessments available for critical systems failures.",
    },
    {
        q: "Do you work with property managers?",
        a: "Absolutely. Jason holds CAM (Certified Apartment Manager) and CPM (Certified Property Manager) credentials. We understand the unique needs of rental property maintenance and tenant coordination.",
    },
    {
        q: "What types of projects do you handle?",
        a: "We specialize in plumbing repairs, structural work, drywall/finishing, property management maintenance, and smart home automation. For projects requiring licensed contractors per California law, we provide referrals to our vetted network.",
    },
];

/* ─── Page ─────────────────────────────────────────────────── */

export default function HomePage() {
    return (
        <>
            <Navigation />

            {/* ── HERO ── */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16 lg:pb-20 relative overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>
                
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left: Headline + bio */}
                        <div className="pt-4 lg:pt-8">
                            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 py-1.5 rounded-full text-sm font-semibold mb-4">
                                <Shield className="w-4 h-4" />
                                OSHA 30 Certified Operations
                            </div>
                            
                            <h1 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold leading-tight mb-4 text-balance">
                                Precision Labor.{" "}
                                <span className="text-accent">Operational Excellence.</span>{" "}
                                0% Chaos.
                            </h1>
                            
                            <p className="text-slate-300 text-lg mb-5 leading-relaxed max-w-lg">
                                Professional handyman services in Bakersfield. 15 years of construction 
                                and high-stakes infrastructure experience. OSHA 30 certified. 
                                Zero failed inspections.
                            </p>
                            
                            {/* Jason Manuel Bio */}
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 mb-6 border border-white/10">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-white font-bold text-xl">JM</span>
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-300 leading-relaxed italic">
                                            &quot;Managed by Jason Manuel, an Operations Manager & Fixer with 15 years of 
                                            construction and high-stakes infrastructure experience. From owning residential 
                                            firms to directing technical logistics for festivals with 250,000+ attendees, 
                                            I bring a &apos;99.99% uptime&apos; mentality to your home repairs. OSHA 30 Certified 
                                            and a former Licensed Plumber.&quot;
                                        </p>
                                        <p className="text-accent font-semibold mt-2">— Jason Manuel, Operations Lead</p>
                                    </div>
                                </div>
                            </div>
                            
                            <ul className="space-y-2 mb-6">
                                {[
                                    "OSHA 30 Certified · Former Licensed Plumber",
                                    "50+ homes · Zero failed inspections",
                                    "CAM & CPM certified property management",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-slate-200 text-sm">
                                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            
                            <a
                                href={PHONE_HREF}
                                className="inline-flex items-center gap-2 border border-slate-500 text-slate-200 hover:text-white hover:border-slate-300 px-5 py-3 rounded-lg text-sm transition"
                            >
                                <Phone className="w-4 h-4" />
                                {PHONE_NUMBER} — Call or Text
                            </a>
                        </div>

                        {/* Right: Form card */}
                        <div className="w-full">
                            <LeadForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TRUST STRIP ── */}
            <section className="bg-secondary border-y border-secondary-dark py-4">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 sm:gap-x-12">
                        {trustBadges.map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <Icon className="w-4 h-4 text-accent" />
                                {text}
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
                            Elite Operations for Your Home
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Infrastructure-grade precision applied to residential repairs. 
                            The same systems that manage 250,000+ attendee events, now managing your project.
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
                            Core Competencies
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Specialized expertise built over 15 years of construction, 
                            property management, and infrastructure operations.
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
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            Request Service Online →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── PRICING ── */}
            <section className="bg-secondary section-padding" id="pricing">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Transparent Pricing
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Flat-rate blocks with no hidden fees. Professional-grade work at predictable prices.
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
                                <Link
                                    href="/contact"
                                    className={`block text-center font-bold py-3 rounded-lg transition ${
                                        highlight
                                            ? "bg-accent hover:bg-accent-dark text-white shadow-lg"
                                            : "bg-primary hover:bg-primary-dark text-white"
                                    }`}
                                >
                                    {cta}
                                </Link>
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
                        <p className="text-slate-500">Infrastructure-grade project management for your home repairs.</p>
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
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            Start Your Project →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── SERVICE AREAS ── */}
            <section className="bg-base section-padding" id="service-areas">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Serving All of Bakersfield
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Complete metro coverage with rapid response times. 
                            Infrastructure support for residential properties across all Bakersfield ZIP codes.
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
                            Operational Excellence Verified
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
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            Join Our Satisfied Clients →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="bg-white section-padding" id="faq">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Operational FAQs
                        </h2>
                        <p className="text-slate-500">Evidence-based answers to your questions.</p>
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
                        Ready for Precision Labor?
                    </h2>
                    <p className="text-primary-200 text-lg mb-8 leading-relaxed">
                        Submit your project photos for a rapid assessment. 
                        We respond within 2 hours, Mon–Sun, 8am–8pm.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition text-base"
                        >
                            Get Your Quote →
                        </Link>
                        <a
                            href={PHONE_HREF}
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition text-base"
                        >
                            <Phone className="w-5 h-5" />
                            {PHONE_NUMBER}
                        </a>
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
