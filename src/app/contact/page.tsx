import type { Metadata } from "next";
import { Phone, MessageSquare, Clock, Shield, CheckCircle, HardHat, Award, Droplets, Building } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";
const EMAIL = "ChaoticallyorganizedAi@proton.me";
const HOURS = "Mon–Sun: 8am – 8pm";

export const metadata: Metadata = {
    title: "Get a Fast Quote | Smart Home & Systems Build Bakersfield",
    description:
        "Request a quote from Bakersfield Pro-Ops Handyman. Smart home installation and systems build services. OSHA 30 Certified. Upload project photos. Call (661) 610-9198.",
};

const contactMethods = [
    {
        icon: Phone,
        title: "Get a Fast Quote",
        detail: PHONE_NUMBER,
        sub: HOURS,
        href: PHONE_HREF,
        label: "Call Now",
    },
    {
        icon: MessageSquare,
        title: "Send Photos",
        detail: PHONE_NUMBER,
        sub: "Text project photos for faster quotes",
        href: `sms:6616109198`,
        label: "Send Photos",
    },
    {
        icon: Clock,
        title: "Response Time",
        detail: "Within 2 Hours",
        sub: HOURS,
        href: null,
        label: null,
    },
];

const trustItems = [
    "OSHA 30 Certified operations",
    "Zero failed inspections record",
    "15 years infrastructure experience",
    "Detailed technical assessment",
];

const certifications = [
    { icon: HardHat, label: "OSHA 30-Construction Safety & Health" },
    { icon: Droplets, label: "Former Licensed Plumber (FL)" },
    { icon: Building, label: "CPM & CAM Certified" },
    { icon: CheckCircle, label: "Zero Failed Inspections" },
];

export default function ContactPage() {
    return (
        <>
            <Navigation />

            {/* Hero */}
            <section className="bg-primary text-white pt-24 pb-12 sm:pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                        Get a Fast Quote: {PHONE_NUMBER}
                    </h1>
                    <p className="text-slate-300 text-lg max-w-xl mx-auto">
                        Upload photos of your project for a rapid, accurate quote. 
                        Jason responds within 2 hours during business hours.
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
                            <h2 className="text-2xl font-bold text-slate-900 mb-2">Submit Your Project</h2>
                            <p className="text-slate-500 text-sm mb-6">
                                The more detail you provide, the faster and more accurate your quote. 
                                Photos are highly recommended — upload below or text to {PHONE_NUMBER}.
                            </p>
                            <ContactForm />
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-5">
                            {/* Certifications */}
                            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
                                <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase tracking-wider">Certified Excellence</h3>
                                <div className="space-y-3">
                                    {certifications.map(({ icon: Icon, label }) => (
                                        <div key={label} className="flex items-center gap-2 text-sm text-slate-700">
                                            <Icon className="w-4 h-4 text-accent" />
                                            {label}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Trust */}
                            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
                                <div className="flex items-center gap-2 mb-4">
                                    <Shield className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold text-slate-800">The Pro-Ops Difference</h3>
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
                                <h3 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wider">Hours</h3>
                                <ul className="text-sm text-slate-600 space-y-1.5">
                                    <li className="flex justify-between">
                                        <span>Monday – Sunday</span>
                                        <span className="font-semibold text-slate-800">8am – 8pm</span>
                                    </li>
                                </ul>
                                <p className="text-xs text-slate-400 mt-3">
                                    Messages outside hours receive priority response the next morning.
                                </p>
                            </div>

                            {/* Direct Call */}
                            <a
                                href={PHONE_HREF}
                                className="flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-5 py-4 rounded-xl transition w-full shadow-lg"
                            >
                                <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">Get a Fast Quote</p>
                                    <p className="text-accent text-sm font-semibold">{PHONE_NUMBER}</p>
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
