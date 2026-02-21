"use client";

import { useState } from "react";
import { Send, Upload, CheckCircle, XCircle, Loader2, MessageSquare } from "lucide-react";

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
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Request Received!</h3>
                <p className="text-slate-600 mb-3">
                    We&apos;ll review your job and text or call you back within 2 hours to confirm your time slot.
                </p>
                <p className="text-sm text-slate-500 flex items-center justify-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    Have more photos? Text them to{" "}
                    <a href="sms:+16615550100" className="text-primary font-semibold hover:underline">
                        (661) 555‑0100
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
                        placeholder="Jane Smith"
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
                            placeholder="(661) 000‑0000"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="jane@example.com"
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
                        <label className="block text-sm font-medium text-slate-700 mb-1">Service Type *</label>
                        <select
                            required
                            name="serviceType"
                            defaultValue="Not Sure Yet"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition bg-white"
                        >
                            <option value="Not Sure Yet">Not Sure Yet — Just Describe It</option>
                            <optgroup label="— Booking Blocks —">
                                <option value="Minimum Service Visit">Minimum Service Visit — $125</option>
                                <option value="Half-Day (up to 4 hours)">Half-Day Block — $350 flat</option>
                                <option value="Full-Day (up to 8 hours)">Full-Day Block — $650 flat</option>
                            </optgroup>
                            <optgroup label="— Smart Home (Synapse) —">
                                <option value="Smart Doorbell + Lock Install">Smart Doorbell + Lock Install</option>
                                <option value="Mesh Wi-Fi Optimization">Mesh Wi-Fi Optimization</option>
                                <option value="Smart Thermostat Calibration">Smart Thermostat Calibration</option>
                                <option value="Synapse Sync Package">Synapse Sync Package — $450+</option>
                            </optgroup>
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

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Describe the Job *</label>
                    <textarea
                        required
                        name="description"
                        rows={4}
                        minLength={10}
                        placeholder="e.g. 'Fix squeaky door, install ceiling fan, patch drywall in bedroom, replace bathroom faucet'"
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition resize-none"
                    />
                </div>

                {/* Photos */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Photos (optional)</label>
                    <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition">
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                            <Upload className="w-4 h-4" />
                            <span>Upload up to 3 photos</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">JPG, PNG, HEIC — max 10MB each</p>
                        <input name="photos" type="file" multiple accept="image/*" className="hidden" />
                    </label>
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
                    {loading ? "Sending..." : "Get My Estimate →"}
                </button>

                <p className="text-xs text-center text-slate-500 pt-1">
                    You won&apos;t be charged now. This just starts the conversation.
                </p>
            </form>
        </div>
    );
}
