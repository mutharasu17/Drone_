import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                obsidian: "#050507",
                carbon: "#0C0C0F",
                smoke: "#1A1A20",
                ash: "#2A2A35",
                silver: "#8A8A9A",
                platinum: "#C8C8D8",
                ivory: "#F0F0F8",
                gold: {
                    DEFAULT: "#C9A84C",
                    light: "#E8C97A",
                    dark: "#A07830",
                    dim: "rgba(201, 168, 76, 0.15)",
                },
            },
            fontFamily: {
                bebas: ["'Bebas Neue'", "sans-serif"],
                inter: ["'Inter'", "sans-serif"],
                mono: ["'Space Mono'", "monospace"],
            },
            fontSize: {
                "display-xl": ["clamp(5rem, 14vw, 14rem)", { lineHeight: "0.9", letterSpacing: "0.01em" }],
                "display-lg": ["clamp(3.5rem, 9vw, 9rem)", { lineHeight: "0.92", letterSpacing: "0.01em" }],
                "display-md": ["clamp(2.5rem, 6vw, 6rem)", { lineHeight: "0.95" }],
            },
            animation: {
                "float": "float 8s ease-in-out infinite",
                "spin-slow": "spin-slow 20s linear infinite",
                "counter-spin": "counter-spin 15s linear infinite",
                "pulse-ring": "pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "shimmer": "shimmer 3s linear infinite",
                "radar": "radar-sweep 4s linear infinite",
                "glow-pulse": "glow-pulse 3s ease-in-out infinite",
                "blink": "blink 1.2s step-end infinite",
                "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                "scale-in": "scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
                    "33%": { transform: "translateY(-8px) rotate(0.5deg)" },
                    "66%": { transform: "translateY(-4px) rotate(-0.5deg)" },
                },
                "spin-slow": {
                    from: { transform: "rotate(0deg)" },
                    to: { transform: "rotate(360deg)" },
                },
                "counter-spin": {
                    from: { transform: "rotate(0deg)" },
                    to: { transform: "rotate(-360deg)" },
                },
                "pulse-ring": {
                    "0%": { transform: "scale(1)", opacity: "0.6" },
                    "100%": { transform: "scale(2.5)", opacity: "0" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% center" },
                    "100%": { backgroundPosition: "200% center" },
                },
                "radar-sweep": {
                    from: { transform: "rotate(0deg)" },
                    to: { transform: "rotate(360deg)" },
                },
                "glow-pulse": {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(201, 168, 76, 0.3)" },
                    "50%": { boxShadow: "0 0 60px rgba(201, 168, 76, 0.7), 0 0 100px rgba(201, 168, 76, 0.3)" },
                },
                blink: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0" },
                },
                "fade-up": {
                    from: { opacity: "0", transform: "translateY(30px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                "scale-in": {
                    from: { opacity: "0", transform: "scale(0.95)" },
                    to: { opacity: "1", transform: "scale(1)" },
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "gold-shimmer": "linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)",
            },
            transitionTimingFunction: {
                "luxury": "cubic-bezier(0.16, 1, 0.3, 1)",
                "cinematic": "cubic-bezier(0.77, 0, 0.175, 1)",
            },
        },
    },
    plugins: [],
};

export default config;
