import type { Metadata } from "next";
import { Phone, MessageSquare, Clock, Shield, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: "Contact & Request Service | Synapse Handyman Bakersfield",
    description:
        "Request handyman service in Bakersfield, CA. Fill out the form or call (661) 555-0100. Synapse Handyman replies within 2 hours, Mon–Sat 7am–6pm.",
};

const contactMethods = [
    {
        icon: Phone,
        title: "Call or Text",
        detail: "(661) 555‑0100",
        sub: "Mon–Sat, 7am–6pm",
        href: "tel:+16615550100",
        label: "Call Now",
    },
    {
        icon: MessageSquare,
        title: "Text Photos",
        detail: "(661) 555‑0100",
        sub: "Text job photos for faster quotes",
        href: "sms:+16615550100",
        label: "Open Text",
    },
    {
        icon: Clock,
        title: "Response Time",
        detail: "Within 2 Hours",
        sub: "Mon–Sat, 7am–6pm",
        href: null,
        label: null,
    },
];

const trustItems = [
    "No obligation estimate — just honest answers",
    "Flat-rate pricing confirmed before we start",
    "Fully insured for your protection",
    "We show up when we say we will",
];

export default function ContactPage() {
    return (
        <>
            <Navigation />

            {/* Hero */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Request Handyman Service
                    </h1>
                    <p className="text-slate-300 text-lg max-w-xl mx-auto">
                        Fill out the form below or call us directly. We reply within 2 hours and can usually schedule within 1–3 business days.
                    </p>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="bg-primary-light text-white py-6">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {contactMethods.map(({ icon: Icon, title, detail, sub, href, label }) => (
                            <div key={title} className="flex items-start gap-3 p-3">
                                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-4 h-4 text-accent" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">{title}</p>
                                    {href ? (
                                        <a href={href} className="text-accent font-semibold hover:underline text-sm">
                                            {detail}
                                        </a>
                                    ) : (
                                        <p className="text-accent font-semibold text-sm">{detail}</p>
                                    )}
                                    <p className="text-primary-200 text-xs mt-0.5">{sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Form + Trust */}
            <section className="bg-base py-14 sm:py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-10 items-start">
                        {/* Form */}
                        <div className="lg:col-span-2">
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Tell Us About the Job</h2>
                            <p className="text-slate-500 text-sm mb-6">
                                The more detail you give us, the faster and more accurate your estimate. Photos help a lot — you can upload them below or text them to (661) 555‑0100 after submitting.
                            </p>
                            <ContactForm />
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-5">
                            {/* Trust */}
                            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
                                <div className="flex items-center gap-2 mb-4">
                                    <Shield className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold text-slate-800">What to Expect</h3>
                                </div>
                                <ul className="space-y-2.5">
                                    {trustItems.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Hours */}
                            <div className="bg-secondary rounded-xl border border-secondary-dark p-6">
                                <h3 className="font-bold text-slate-800 mb-3 text-sm">Hours of Operation</h3>
                                <ul className="text-sm text-slate-600 space-y-1.5">
                                    <li className="flex justify-between">
                                        <span>Monday – Friday</span>
                                        <span className="font-semibold text-slate-800">7am – 6pm</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="font-semibold text-slate-800">7am – 6pm</span>
                                    </li>
                                    <li className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="text-slate-400">Closed</span>
                                    </li>
                                </ul>
                                <p className="text-xs text-slate-400 mt-3">
                                    We reply to all messages received outside business hours first thing the next morning.
                                </p>
                            </div>

                            {/* Direct Call */}
                            <a
                                href="tel:+16615550100"
                                className="flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-5 py-4 rounded-xl transition w-full shadow-lg"
                            >
                                <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">Prefer to Call?</p>
                                    <p className="text-accent text-sm font-semibold">(661) 555‑0100</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
