"use client";

import { useState } from "react";
import { Send, Upload, CheckCircle, XCircle, Loader2, MessageSquare, Camera } from "lucide-react";

const PHONE_NUMBER = "(661) 610-9198";
const PHONE_HREF = "tel:6616109198";

export default function ContactForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const formData = new FormData(e.currentTarget);
        const utms = new URLSearchParams(window.location.search).toString();
        formData.append("utms", utms);

        try {
            const res = await fetch("/api/lead", { method: "POST", body: formData });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Submission failed. Please try again.");
            }
            setSuccess(true);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-form text-center border-t-4 border-green-500">
                <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Project Received!</h3>
                <p className="text-slate-600 mb-3">
                    Jason will review your project and respond within 2 hours with a detailed assessment.
                </p>
                <p className="text-sm text-slate-500 flex items-center justify-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    Have more photos? Text them to{" "}
                    <a href={PHONE_HREF} className="text-primary font-semibold hover:underline">
                        {PHONE_NUMBER}
                    </a>
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-card">
            {error && (
                <div className="mb-5 p-3.5 bg-red-50 text-red-700 rounded-lg flex items-start gap-3 text-sm">
                    <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input
                        required
                        name="name"
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                    />
                </div>

                {/* Phone + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
                        <input
                            required
                            name="mobile"
                            type="tel"
                            inputMode="tel"
                            placeholder="(661) 000-0000"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="you@email.com"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                </div>

                {/* Address + ZIP */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-1">Street Address</label>
                        <input
                            name="address"
                            type="text"
                            placeholder="123 Main St"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">ZIP *</label>
                        <input
                            required
                            name="zip"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]{5}"
                            maxLength={5}
                            placeholder="93301"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                </div>

                {/* Service Type + Preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Project Type</label>
                        <select
                            name="serviceType"
                            defaultValue="Not Sure Yet"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition bg-white"
                        >
                            <option value="Not Sure Yet">Not Sure Yet — Describe Below</option>
                            <option value="Plumbing">Plumbing & Critical Systems</option>
                            <option value="Structural">Structural & Interior Finishing</option>
                            <option value="Property Management">Property Management</option>
                            <option value="Smart Home">Smart Systems & Automation</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
                        <input
                            name="preferredDate"
                            type="date"
                            min={new Date().toISOString().split("T")[0]}
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                </div>

                {/* Photo Upload */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        <span className="flex items-center gap-2">
                            <Camera className="w-4 h-4 text-accent" />
                            Project Photos (Recommended)
                        </span>
                    </label>
                    <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 hover:border-accent transition">
                        <div className="flex flex-col items-center gap-1">
                            <Upload className="w-5 h-5 text-slate-400" />
                            <span className="text-slate-600 text-sm">Upload up to 3 photos</span>
                            <span className="text-slate-400 text-xs">JPG, PNG — max 10MB each</span>
                        </div>
                        <input name="photos" type="file" multiple accept="image/*" className="hidden" />
                    </label>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Project Description *</label>
                    <textarea
                        required
                        name="description"
                        rows={4}
                        minLength={10}
                        placeholder="Describe your project in detail..."
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition resize-none"
                    />
                </div>

                <button
                    disabled={loading}
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-base py-4 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
                >
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    )}
                    {loading ? "Sending..." : "Get My Quote →"}
                </button>

                <p className="text-xs text-center text-slate-500 pt-1">
                    You won&apos;t be charged now. This starts the assessment process.
                </p>
            </form>
        </div>
    );
}
