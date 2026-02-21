"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Zap, Menu, X, Phone } from "lucide-react";

export default function Navigation() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled 
                    ? "bg-white/95 backdrop-blur-md shadow-md" 
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link 
                        href="/" 
                        className={`flex items-center gap-2 font-extrabold text-lg tracking-tight transition-colors ${
                            scrolled ? "text-primary" : "text-white"
                        }`}
                    >
                        <Zap className="w-5 h-5 text-accent" />
                        <span>Synapse Handyman</span>
                        <span className={`hidden sm:inline text-sm font-medium ${
                            scrolled ? "text-slate-400" : "text-white/70"
                        }`}>
                            | Bakersfield, CA
                        </span>
                    </Link>

                    {/* Desktop nav - max 3 links */}
                    <nav className="hidden md:flex items-center gap-1">
                        <Link 
                            href="/services" 
                            className={`text-sm font-medium px-3 py-2 rounded-lg transition ${
                                scrolled 
                                    ? "text-slate-600 hover:text-primary hover:bg-slate-100" 
                                    : "text-white/80 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            Services
                        </Link>
                        <Link 
                            href="/service-areas" 
                            className={`text-sm font-medium px-3 py-2 rounded-lg transition ${
                                scrolled 
                                    ? "text-slate-600 hover:text-primary hover:bg-slate-100" 
                                    : "text-white/80 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            Service Areas
                        </Link>
                        <Link 
                            href="/#faq" 
                            className={`text-sm font-medium px-3 py-2 rounded-lg transition ${
                                scrolled 
                                    ? "text-slate-600 hover:text-primary hover:bg-slate-100" 
                                    : "text-white/80 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            FAQ
                        </Link>
                    </nav>

                    {/* Desktop CTAs */}
                    <div className="hidden md:flex items-center gap-3">
                        <a 
                            href="tel:+16615550100" 
                            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg border-2 transition ${
                                scrolled 
                                    ? "border-primary text-primary hover:bg-primary hover:text-white" 
                                    : "border-white/50 text-white hover:bg-white hover:text-primary"
                            }`}
                        >
                            <Phone className="w-4 h-4" />
                            <span className="hidden lg:inline">Call:</span>
                            <span>(661) 555‑0100</span>
                        </a>
                        <Link 
                            href="/contact" 
                            className="bg-accent hover:bg-accent-dark text-white text-sm font-bold px-5 py-2.5 rounded-lg transition shadow-lg hover:shadow-xl"
                        >
                            Request Service
                        </Link>
                    </div>

                    {/* Mobile: hamburger only */}
                    <div className="flex md:hidden items-center gap-3">
                        <button
                            onClick={() => setOpen(!open)}
                            className={`p-2 rounded-lg transition ${
                                scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
                            }`}
                            aria-label="Toggle menu"
                        >
                            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile dropdown */}
            {open && (
                <div className="md:hidden bg-white border-t border-slate-100 shadow-xl px-4 pb-5 pt-3">
                    <nav className="flex flex-col gap-1">
                        <Link 
                            href="/services" 
                            onClick={() => setOpen(false)} 
                            className="text-slate-700 font-medium py-3 px-2 border-b border-slate-100 text-base hover:text-primary"
                        >
                            Services
                        </Link>
                        <Link 
                            href="/service-areas" 
                            onClick={() => setOpen(false)} 
                            className="text-slate-700 font-medium py-3 px-2 border-b border-slate-100 text-base hover:text-primary"
                        >
                            Service Areas
                        </Link>
                        <Link 
                            href="/#faq" 
                            onClick={() => setOpen(false)} 
                            className="text-slate-700 font-medium py-3 px-2 border-b border-slate-100 text-base hover:text-primary"
                        >
                            FAQ
                        </Link>
                        <Link 
                            href="/contact" 
                            onClick={() => setOpen(false)} 
                            className="mt-4 bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-lg text-center text-base shadow-lg"
                        >
                            Request Service
                        </Link>
                        <a 
                            href="tel:+16615550100" 
                            className="flex items-center justify-center gap-2 border-2 border-primary text-primary font-semibold py-4 rounded-lg mt-3 text-base hover:bg-primary hover:text-white transition"
                        >
                            <Phone className="w-4 h-4" />
                            (661) 555‑0100
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
