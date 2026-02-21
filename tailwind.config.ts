import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // God-mode palette: Trust + Competence + No BS
                primary: {
                    DEFAULT: "#1e3a5f",      // Deep desaturated navy - trust, stability
                    light: "#2d4a6f",
                    dark: "#152a45",
                    50: "#f0f4f8",
                    100: "#d9e2ec",
                    200: "#bcccdc",
                    300: "#9fb3c8",
                    400: "#829ab1",
                    500: "#627d98",
                    600: "#486581",
                    700: "#334e68",
                    800: "#243b53",
                    900: "#102a43",
                },
                secondary: {
                    DEFAULT: "#e8e4df",      // Warm construction neutral - greige
                    light: "#f5f3f0",
                    dark: "#d4cfc7",
                    50: "#faf9f7",
                    100: "#f5f3f0",
                    200: "#e8e4df",
                    300: "#d4cfc7",
                    400: "#b8b2a7",
                },
                accent: {
                    DEFAULT: "#f59e0b",      // Golden yellow/safety orange - CTAs
                    light: "#fbbf24",
                    dark: "#d97706",
                    50: "#fffbeb",
                    100: "#fef3c7",
                    200: "#fde68a",
                    300: "#fcd34d",
                    400: "#fbbf24",
                    500: "#f59e0b",
                    600: "#d97706",
                    700: "#b45309",
                },
                base: {
                    DEFAULT: "#f7f7f7",      // Off-white background
                    light: "#fafafa",
                    dark: "#f0f0f0",
                },
                // Keep old brand colors for backward compatibility during transition
                brand: {
                    dark: "#0f172a",
                    blue: "#1d4ed8",
                    light: "#eff6ff",
                    accent: "#93c5fd",
                    orange: "#f59e0b",       // Updated to new accent
                },
            },
            fontFamily: {
                sans: [
                    "var(--font-inter)",
                    "system-ui",
                    "-apple-system",
                    "BlinkMacSystemFont",
                    "Segoe UI",
                    "Roboto",
                    "sans-serif",
                ],
            },
            fontSize: {
                // Responsive typography scale
                "display-lg": ["2.625rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],  // 42px
                "display": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }],     // 36px
                "display-sm": ["1.875rem", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" }],  // 30px
                "heading": ["1.625rem", { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "600" }],    // 26px
                "heading-sm": ["1.375rem", { lineHeight: "1.3", fontWeight: "600" }],                              // 22px
                "body-lg": ["1.125rem", { lineHeight: "1.6" }],                                                    // 18px
                "body": ["1rem", { lineHeight: "1.6" }],                                                           // 16px
                "body-sm": ["0.875rem", { lineHeight: "1.5" }],                                                    // 14px
                "caption": ["0.75rem", { lineHeight: "1.5" }],                                                     // 12px
            },
            spacing: {
                "18": "4.5rem",
                "22": "5.5rem",
            },
            boxShadow: {
                "card": "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
                "card-hover": "0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)",
                "form": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
