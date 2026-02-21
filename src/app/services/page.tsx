import type { Metadata } from "next";
import Link from "next/link";
import {
    Wrench,
    DoorOpen,
    Layers,
    Lightbulb,
    Tv,
    Home,
    Wifi,
    CheckCircle,
    Phone,
    ChevronRight,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Handyman Services in Bakersfield, CA | Synapse Handyman",
    description:
        "Synapse Handyman offers general repairs, door & hardware fixes, drywall patching, fixture installation, TV mounting, and home maintenance in Bakersfield, CA. Flat-rate bookings.",
};

const services = [
    {
        icon: Wrench,
        id: "repairs",
        title: "General Repairs & Punch Lists",
        intro:
            "Got a list that's been sitting on the fridge for months? That's exactly what we're built for. One visit, one pro, your whole list.",
        tasks: [
            "Squeaky floors and stair treads",
            "Cabinet doors and drawer hardware",
            "Leaky faucets and running toilets",
            "Broken blinds or window hardware",
            "Weather stripping and door sweeps",
            "Screen door repair or replacement",
            "Caulking around tubs, sinks, and windows",
            "Baby-proofing and safety installs",
        ],
        when: "Book a Small Fix Visit for 1–2 items or a Half-Day block if your list is 4+ items.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: DoorOpen,
        id: "doors",
        title: "Doors & Hardware",
        intro:
            "Doors that stick, slam, or don't latch right are one of the most common complaints we hear — and one of the most satisfying fixes to knock out.",
        tasks: [
            "Adjust and plane sticky or dragging doors",
            "Fix misaligned door strikes and latches",
            "Replace interior and exterior door handles",
            "Install deadbolts and smart locks",
            "Fix squeaky or worn door hinges",
            "Adjust closet bifold and sliding doors",
            "Replace door threshold and sweeps",
            "Install or rehang interior doors",
        ],
        when: "Most door issues are resolved in under an hour. Bundle multiple doors into a Half-Day block for best value.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
    {
        icon: Layers,
        id: "drywall",
        title: "Drywall & Paint Touch‑Ups",
        intro:
            "Nail holes, scuffs, dents, and small cracks shouldn't stare at you from the wall. We patch, texture-match, and touch up so it looks like it never happened.",
        tasks: [
            "Nail hole filling and finish sanding",
            "Small to medium drywall patches (up to 6\")",
            "Texture matching — orange peel, knockdown, smooth",
            "Paint touch-ups to match existing color",
            "Water stain repairs after leak fixes",
            "Corner bead repair and dings on drywall edges",
            "Scuff and scratch repair on walls and baseboards",
            "Anchor hole repair after TV or shelf removal",
        ],
        when: "Send us a photo before booking — texture and paint matching works best when we can see the area ahead of time.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Lightbulb,
        id: "fixtures",
        title: "Fixture Installation",
        intro:
            "New fixtures make a room feel fresh. We'll have them installed, leveled, and working before we pack up — no leaving half-assembled fans on the floor.",
        tasks: [
            "Ceiling fan installation (with existing wiring)",
            "Light fixture swaps — pendants, vanities, flush mounts",
            "Bathroom vanity and faucet installation",
            "Kitchen faucet replacement",
            "Showerhead and valve trim replacement",
            "Bathroom exhaust fan replacement",
            "Under-cabinet lighting installation",
            "Doorbell installation (wired or battery)",
        ],
        when: "We handle fixture swaps — existing wiring or plumbing must already be in place. Not a licensed electrician or plumber.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
    {
        icon: Tv,
        id: "mounting",
        title: "TV Mounting & Light Carpentry",
        intro:
            "From a clean gallery wall to a 75\" TV above the fireplace — we mount it level, hide the cables where possible, and leave no mess behind.",
        tasks: [
            "TV wall mounting — all sizes, all wall types",
            "Cable concealment and cord management",
            "Floating shelf installation",
            "Curtain rod and drapery hardware",
            "Picture hanging and gallery wall layouts",
            "Towel bars, toilet paper holders, hooks",
            "Closet organization systems (IKEA Pax, Elfa, etc.)",
            "Mirror and heavy wall art mounting",
        ],
        when: "Let us know the TV size and wall type (drywall, concrete, brick) when booking so we bring the right hardware.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
    {
        icon: Home,
        id: "maintenance",
        title: "Home Maintenance & Caulking",
        intro:
            "The annual to-do list that never gets done. Book a full-day block, give us the list, and start the year with everything checked off.",
        tasks: [
            "Tub, tile, and shower re-caulking",
            "Window and door exterior caulking",
            "HVAC filter replacement and vent cleaning",
            "Smoke and CO detector battery replacement",
            "Gutter downspout and splash block adjustments",
            "Attic hatch and access panel re-sealing",
            "Dryer vent cleaning and reconnection",
            "Outdoor hose bib and spigot checks",
        ],
        when: "Great for seasonal maintenance. Many customers book a Full-Day block twice a year to stay on top of everything.",
        accent: "bg-secondary border-secondary-dark",
        iconBg: "bg-slate-700",
    },
    {
        icon: Wifi,
        id: "digital",
        title: "Digital & Smart Home Services",
        intro:
            "The \"Synapse\" in Synapse Handyman. We install, configure, and optimize smart home devices — not just hang them on the wall, but actually get them working the way they're supposed to.",
        tasks: [
            "Smart doorbell installation and app setup (Ring, Nest, Eufy)",
            "Smart lock install and keypad programming",
            "Mesh Wi-Fi system placement and optimization (Eero, Orbi, Google)",
            "Smart thermostat installation and calibration (Nest, Ecobee, Honeywell)",
            "Smart switch and dimmer replacement",
            "Smart plug and energy monitor setup",
            "Home security camera mounting and network config",
            "Synapse Sync Package — full home tech audit + 3 device installs",
        ],
        when: "Rates start at $125 for thermostat calibration up to $450+ for the full Synapse Sync Package. Text us your device list for a fast quote.",
        accent: "bg-primary/5 border-primary/10",
        iconBg: "bg-primary",
    },
];

export default function ServicesPage() {
    return (
        <>
            <Navigation />

            {/* Hero */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        What We Fix, Install & Maintain
                    </h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        From a single sticky door to a full day of punch list work — Synapse Handyman handles the jobs that pile up around the house. Flat-rate pricing, real response times.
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
                                        href="tel:+16615550100"
                                        className="flex items-center gap-2 border border-slate-300 text-slate-600 hover:text-slate-900 font-medium px-6 py-2.5 rounded-lg text-sm transition"
                                    >
                                        <Phone className="w-4 h-4" />
                                        Call to Ask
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
                    <h2 className="text-2xl sm:text-3xl font-bold mb-3">Don&apos;t See Your Job Listed?</h2>
                    <p className="text-primary-200 mb-7">
                        Send us a description or a photo and we&apos;ll let you know if it&apos;s in our wheelhouse. Most general handyman tasks are.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-lg transition shadow-lg"
                        >
                            Send Us Your List →
                        </Link>
                        <a
                            href="tel:+16615550100"
                            className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary font-bold px-8 py-4 rounded-lg transition"
                        >
                            <Phone className="w-5 h-5" />
                            (661) 555‑0100
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
