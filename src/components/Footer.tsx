import Link from "next/link";
import { HardHat, Phone, Mail, MapPin, Clock } from "lucide-react";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";
const EMAIL = "ChaoticallyorganizedAi@proton.me";
const HOURS = "Mon–Sun: 8am – 8pm";

export default function Footer() {
    return (
        <footer className="bg-primary-dark text-slate-400">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-3">
                            <HardHat className="w-5 h-5 text-accent" />
                            <span className="text-white font-bold text-lg tracking-tight">Bakersfield Pro-Ops</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-4">
                            OSHA 30 Certified handyman services with 15 years of operational excellence. 
                            Zero failed inspections. Precision labor for your home.
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            {HOURS}
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services#plumbing" className="hover:text-white transition">Plumbing & Critical Systems</Link></li>
                            <li><Link href="/services#structural" className="hover:text-white transition">Structural & Finishing</Link></li>
                            <li><Link href="/services#property" className="hover:text-white transition">Property Management</Link></li>
                            <li><Link href="/services#smart" className="hover:text-white transition">Smart Home Automation</Link></li>
                        </ul>
                    </div>

                    {/* Service Areas */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Service Areas</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/service-areas#rosedale" className="hover:text-white transition">Rosedale</Link></li>
                            <li><Link href="/service-areas#seven-oaks" className="hover:text-white transition">Seven Oaks</Link></li>
                            <li><Link href="/service-areas#southwest" className="hover:text-white transition">SW Bakersfield</Link></li>
                            <li><Link href="/service-areas#downtown" className="hover:text-white transition">Downtown</Link></li>
                            <li><Link href="/service-areas" className="text-accent hover:text-white transition">View All Areas →</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <a href={PHONE_HREF} className="hover:text-white transition">{PHONE_NUMBER}</a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <a href={`mailto:${EMAIL}`} className="hover:text-white transition">{EMAIL}</a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <span>Bakersfield, CA</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Clock className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                <span>{HOURS}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary-light/30 mt-12 pt-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                        <p className="text-xs text-slate-500">
                            © {new Date().getFullYear()} Bakersfield Pro-Ops Handyman. All rights reserved.
                        </p>
                        <p className="text-xs text-slate-600">
                            Not a licensed contractor in California. Work within CA Business and Professions Code limits.
                        </p>
                    </div>
                    <div className="text-center mt-4">
                        <p className="text-xs text-accent font-medium">
                            Built and Managed by Chaotically Organized AI
                        </p>
                    </div>
                </div>
                {/* Spacer for mobile sticky bar */}
                <div className="h-16 sm:h-0" />
            </div>
        </footer>
    );
}
