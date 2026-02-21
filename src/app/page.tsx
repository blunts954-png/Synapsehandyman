import Link from "next/link";
import {
    CheckCircle,
    Star,
    Phone,
    Clock,
    Shield,
    Wrench,
    DoorOpen,
    Layers,
    Lightbulb,
    Tv,
    Home,
    ChevronRight,
    MapPin,
    MessageSquare,
    Hammer,
    ThumbsUp,
    Award,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LeadForm from "@/components/LeadForm";

/* ─── Data ─────────────────────────────────────────────────── */

const trustBadges = [
    { icon: Star, text: "5‑Star Rated" },
    { icon: Clock, text: "2‑Hour Response" },
    { icon: Shield, text: "Fully Insured" },
    { icon: ThumbsUp, text: "Satisfaction Guaranteed" },
];

const whyItems = [
    {
        icon: Clock,
        title: "We Actually Show Up",
        body: "Booked slot is your slot — no waiting around. We confirm 24 hours ahead.",
    },
    {
        icon: Shield,
        title: "Transparent, Flat Pricing",
        body: "You know the cost before we start. No hidden fees. No surprises on the invoice.",
    },
    {
        icon: CheckCircle,
        title: "One Call, One Pro",
        body: "Your handyman handles the full list — ceiling fan, drywall patch, door fix, all of it.",
    },
    {
        icon: MessageSquare,
        title: "Text Us Photos",
        body: "Snap a pic of the job and text it over. We show up with the right parts.",
    },
];

const services = [
    {
        icon: Wrench,
        title: "General Repairs & Punch Lists",
        slug: "repairs",
        description:
            "Doors that stick, drywall dings, leaky faucets, broken blinds — we knock it all out in one visit.",
    },
    {
        icon: DoorOpen,
        title: "Doors & Hardware",
        slug: "doors",
        description:
            "Squeaky hinges, deadbolt installs, door handles, closet hardware — your doors will work right.",
    },
    {
        icon: Layers,
        title: "Drywall & Paint Touch‑Ups",
        slug: "drywall",
        description:
            "Nail holes, scuffs, small cracks, water‑stain patches. We match texture and leave walls looking new.",
    },
    {
        icon: Lightbulb,
        title: "Fixture Installation",
        slug: "fixtures",
        description:
            "Ceiling fans, light fixtures, bathroom vanities, kitchen faucets — fully installed and tested.",
    },
    {
        icon: Tv,
        title: "TV Mounting & Carpentry",
        slug: "mounting",
        description:
            "Flat‑screen mounts, floating shelves, curtain rods, towel bars — precise and clean every time.",
    },
    {
        icon: Home,
        title: "Home Maintenance",
        slug: "maintenance",
        description:
            "Tub and tile re‑caulk, weatherstripping, HVAC filter swaps — the seasonal list handled at once.",
    },
];

const pricing = [
    {
        name: "Minimum Service",
        useCase: "1–2 quick fixes",
        tagline: "First 30–60 min + travel",
        price: "$125",
        priceSuffix: "flat minimum",
        features: [
            "Covers arrival + first task",
            "Great for 1–2 quick items",
            "$75–$95/hr beyond minimum",
        ],
        cta: "Book This Block →",
        highlight: false,
    },
    {
        name: "Half‑Day Block",
        useCase: "4–8 item list",
        tagline: "4 hours · includes travel",
        price: "$350",
        priceSuffix: "flat rate",
        features: [
            "4 hours of focused work",
            "Perfect for 4–8 item lists",
            "Travel included — no extras",
        ],
        cta: "Book This Block →",
        highlight: true,
    },
    {
        name: "Full‑Day Block",
        useCase: "Whole‑house punch list",
        tagline: "8 hours · best value",
        price: "$650",
        priceSuffix: "flat rate",
        features: [
            "8 hours — knock it ALL out",
            "Best value for long lists",
            "Travel included, lunch break",
        ],
        cta: "Book This Block →",
        highlight: false,
    },
];

const physicalTasks = [
    { task: "TV Mounting (up to 65\")", rate: "$150 – $250" },
    { task: "Ceiling Fan Replacement", rate: "$150 – $300" },
    { task: "Faucet / Garbage Disposal", rate: "$175 – $250" },
    { task: "Toilet Replacement", rate: "$250 – $450" },
    { task: "Drywall Patch & Texture", rate: "$150 – $400 / patch" },
];

const digitalTasks = [
    { task: "Smart Doorbell + Lock Install", rate: "$200 – $350" },
    { task: "Mesh Wi‑Fi Optimization", rate: "$150 – $300" },
    { task: "Smart Thermostat Calibration", rate: "$125 – $200" },
    { task: "Synapse Sync Package", rate: "$450+" },
];

const steps = [
    {
        num: "01",
        title: "Tell us what's broken",
        body: "Fill out the form. Takes under 2 minutes.",
    },
    {
        num: "02",
        title: "We text you back",
        body: "Within 2 hours with a time and price.",
    },
    {
        num: "03",
        title: "We show up and fix it",
        body: "You only pay when you're happy.",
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
        name: "Maria G.",
        location: "Rosedale, 93312",
        stars: 5,
        jobType: "Half‑Day Block",
        text: "Finally found a handyman who actually shows up. He fixed our ceiling fan, patched two walls, and replaced a door handle all in one afternoon. Already booked him again.",
    },
    {
        name: "James T.",
        location: "SW Bakersfield, 93309",
        stars: 5,
        jobType: "Half‑Day Block",
        text: "Hired for a half‑day block and got through my entire punch list. Professional, fast, and the price was exactly what was quoted. Highly recommend.",
    },
    {
        name: "Linda R.",
        location: "East Bakersfield, 93306",
        stars: 5,
        jobType: "General Repairs",
        text: "Called three other handymen who never called back. Synapse replied within an hour, showed up on time, and did great work. This is now my go‑to.",
    },
];

const faqs = [
    {
        q: "How much does a handyman cost in Bakersfield, CA?",
        a: "Synapse Handyman charges a $125 minimum for small fix visits (1–2 items). Half‑day (4 hours) and full‑day (8 hours) flat rates are quoted based on your job list — contact us for a fast estimate.",
    },
    {
        q: "What areas do you serve near Bakersfield?",
        a: "We serve all of Bakersfield including Rosedale (93312), Oildale (93308), East Bakersfield (93306/93307), Southwest Bakersfield (93309/93313), Seven Oaks (93311), Downtown (93301), Stockdale, Greenacres, Kern City, and Panorama Hills.",
    },
    {
        q: "How quickly can you respond to a service request?",
        a: "We text or call back within 2 hours of receiving your request, Monday through Saturday, 7am–6pm. Most appointments are booked within 1–3 business days.",
    },
    {
        q: "Are you licensed and insured?",
        a: "Synapse Handyman is fully insured and performs minor home repair work within California handyman limits. We do not perform work requiring a state contractor's license.",
    },
    {
        q: "Can you handle a list of repairs in one visit?",
        a: "Absolutely — that's our specialty. Book a half‑day or full‑day block and send us your full list. We'll work through as many items as possible during your time slot.",
    },
    {
        q: "Do I need to supply materials and parts?",
        a: "No — tell us what you need in the job description and we'll pick up standard materials. Parts are billed at cost. For specialty items, we'll confirm with you before purchasing.",
    },
    {
        q: "How do I get a quote for my project?",
        a: "Fill out the form on this page or text us a description and photos to (661) 555‑0100. We'll respond with a flat‑rate quote or a time estimate within 2 hours.",
    },
];

/* ─── Page ─────────────────────────────────────────────────── */

export default function HomePage() {
    return (
        <>
            <Navigation />

            {/* ── HERO ── */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16 lg:pb-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left: Headline + bullets */}
                        <div className="pt-4 lg:pt-8">
                            <h1 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold leading-tight mb-4 text-balance">
                                Your Whole Honey‑Do List.{" "}
                                <span className="text-accent">One Visit.</span>
                            </h1>
                            <p className="text-slate-300 text-lg mb-5 leading-relaxed max-w-lg">
                                Flat‑rate half‑day and full‑day handyman in Bakersfield. We text back within 2 hours. No no‑shows. No surprises.
                            </p>
                            <ul className="space-y-2 mb-6">
                                {[
                                    "Repairs, installs, drywall, doors & more",
                                    "Transparent pricing, no hidden fees",
                                    "Fully insured, local to Bakersfield",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-2.5 text-slate-200 text-sm">
                                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href="tel:+16615550100"
                                className="inline-flex items-center gap-2 border border-slate-500 text-slate-200 hover:text-white hover:border-slate-300 px-5 py-3 rounded-lg text-sm transition"
                            >
                                <Phone className="w-4 h-4" />
                                (661) 555‑0100 — Call or Text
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

            {/* ── WHY SYNAPSE ── */}
            <section className="bg-base section-padding">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Why Bakersfield Homeowners Choose Synapse
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            We built the service we always wished existed — responsive, honest, and actually good at the work.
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
                            What We Fix, Install & Maintain
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            From a single sticky door to a 10‑item punch list — we handle the jobs that pile up around the house.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                            Simple, Transparent Pricing
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            No hourly surprises. Book by the block — you know your cost before we pick up a tool.
                        </p>
                    </div>

                    {/* 3-card pricing grid */}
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

                    <p className="text-center text-xs text-slate-500 mt-4">
                        Actual quote confirmed before work begins. No surprise invoices.
                    </p>

                    {/* Task-specific pricing table */}
                    <div className="mt-12 grid sm:grid-cols-2 gap-5">
                        {/* Physical */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
                            <div className="bg-primary px-5 py-3">
                                <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                                    Common Task Rates — Labor Only
                                </h3>
                            </div>
                            <table className="w-full text-sm">
                                <tbody className="divide-y divide-slate-100">
                                    {physicalTasks.map(({ task, rate }) => (
                                        <tr key={task} className="hover:bg-slate-50 transition">
                                            <td className="px-5 py-3 text-slate-700">{task}</td>
                                            <td className="px-5 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">{rate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Digital / Synapse */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
                            <div className="bg-primary-dark px-5 py-3 flex items-center gap-2">
                                <h3 className="text-white font-bold text-sm uppercase tracking-wider">
                                    Digital & Smart Home — Synapse
                                </h3>
                            </div>
                            <table className="w-full text-sm">
                                <tbody className="divide-y divide-slate-100">
                                    {digitalTasks.map(({ task, rate }) => (
                                        <tr key={task} className={task === "Synapse Sync Package" ? "bg-primary/5" : "hover:bg-slate-50 transition"}>
                                            <td className="px-5 py-3 text-slate-700">
                                                {task === "Synapse Sync Package" ? (
                                                    <span className="font-semibold text-primary">{task}</span>
                                                ) : task}
                                            </td>
                                            <td className="px-5 py-3 text-right font-semibold text-slate-900 whitespace-nowrap">{rate}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <div className="px-5 py-3 border-t border-slate-100 bg-primary/5">
                                <p className="text-xs text-slate-500">
                                    Synapse Sync: full home tech audit + 3 smart device installs.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 text-center">
                        <p className="text-xs text-slate-400 mb-1">
                            Hourly rate: $75–$95/hr · All rates are labor only · Parts billed at cost
                        </p>
                        <p className="text-xs text-slate-400">
                            Not a licensed contractor. Minor work under California limits only.
                        </p>
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition"
                        >
                            Request Service Online →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ── */}
            <section className="bg-white section-padding">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            How It Works
                        </h2>
                        <p className="text-slate-500">Three steps from &quot;things are broken&quot; to &quot;everything works.&quot;</p>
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
                            Request Service Online →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── SERVICE AREAS ── */}
            <section className="bg-base section-padding" id="service-areas">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Serving All of Bakersfield, CA
                        </h2>
                        <p className="text-slate-500 max-w-xl mx-auto">
                            Based in Bakersfield — no travel fees within the metro. We cover every neighborhood from Rosedale to East Bakersfield.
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
                            Not sure we cover your area? Check the full map →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            <section className="bg-secondary section-padding">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            What Bakersfield Homeowners Say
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
                            Request Service Online →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section className="bg-white section-padding" id="faq">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-slate-500">Everything you need to know before booking.</p>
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
                        Ready to Fix That List?
                    </h2>
                    <p className="text-primary-200 text-lg mb-8 leading-relaxed">
                        Fill out the form above or call us now. We reply within 2 hours and can usually schedule within 1–3 days.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition text-base"
                        >
                            Request Service Online →
                        </Link>
                        <a
                            href="tel:+16615550100"
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition text-base"
                        >
                            <Phone className="w-5 h-5" />
                            (661) 555‑0100
                        </a>
                    </div>
                </div>
            </section>

            {/* ── MOBILE STICKY BAR ── */}
            <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-primary border-t border-primary-light flex">
                <a
                    href="tel:+16615550100"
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
                    Get Estimate
                </Link>
            </div>

            <Footer />
        </>
    );
}
