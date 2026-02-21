import Link from "next/link";
import { Zap, Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary-dark text-slate-400">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-3">
                            <Zap className="w-5 h-5 text-accent" />
                            <span className="text-white font-bold text-lg tracking-tight">Synapse Handyman</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-4">
                            Fast, reliable handyman services in Bakersfield, CA. Half‑day & full‑day bookings. Transparent pricing. No nonsense.
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Serving Bakersfield & surrounding areas · Mon–Sat 7am–6pm
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services#repairs" className="hover:text-white transition">General Repairs</Link></li>
                            <li><Link href="/services#doors" className="hover:text-white transition">Doors & Hardware</Link></li>
                            <li><Link href="/services#drywall" className="hover:text-white transition">Drywall & Paint</Link></li>
                            <li><Link href="/services#fixtures" className="hover:text-white transition">Fixture Installs</Link></li>
                            <li><Link href="/services#mounting" className="hover:text-white transition">TV Mounting</Link></li>
                            <li><Link href="/services#maintenance" className="hover:text-white transition">Home Maintenance</Link></li>
                        </ul>
                    </div>

                    {/* Service Areas */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Service Areas</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/service-areas#rosedale" className="hover:text-white transition">Rosedale</Link></li>
                            <li><Link href="/service-areas#oildale" className="hover:text-white transition">Oildale</Link></li>
                            <li><Link href="/service-areas#east-bakersfield" className="hover:text-white transition">East Bakersfield</Link></li>
                            <li><Link href="/service-areas#southwest" className="hover:text-white transition">SW Bakersfield</Link></li>
                            <li><Link href="/service-areas#seven-oaks" className="hover:text-white transition">Seven Oaks</Link></li>
                            <li><Link href="/service-areas" className="text-accent hover:text-white transition">View All Areas →</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <a href="tel:+16615550100" className="hover:text-white transition">(661) 555‑0100</a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <a href="mailto:hello@synapsehandyman.com" className="hover:text-white transition">hello@synapsehandyman.com</a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <span>Bakersfield, CA 93301</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Clock className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <span>Mon–Sat: 7am–6pm</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary-light/30 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} Synapse Handyman Service. All rights reserved. Bakersfield, CA.
                    </p>
                    <p className="text-xs text-slate-600">
                        Not a licensed contractor. Minor work under California limits only.
                    </p>
                </div>
                {/* Spacer for mobile sticky bar */}
                <div className="h-16 sm:h-0" />
            </div>
        </footer>
    );
}
