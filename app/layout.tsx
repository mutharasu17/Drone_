import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "PHANTOM | Vortex Aerospace | Next-Generation Autonomous Combat Platform",
    description:
        "PHANTOM by Vortex Aerospace — the world's most advanced autonomous aerial combat platform. Engineered for absolute precision, stealth, and dominance. Available for government and allied defense procurement.",
    keywords: ["phantom drone", "autonomous combat drone", "Vortex Aerospace", "military drone", "defense platform", "stealth drone"],
    openGraph: {
        title: "PHANTOM | Vortex Aerospace",
        description: "Next-generation autonomous aerial dominance. Precision. Stealth. Supremacy.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@100;200;300;400;500;600&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="bg-obsidian text-ivory antialiased overflow-x-hidden">
                {/* Film grain */}
                <div aria-hidden="true" className="noise-overlay" />
                {/* Scanlines */}
                <div aria-hidden="true" className="scanlines" />
                {/* Custom Cursor */}
                <div id="cursor-dot" aria-hidden="true" />
                <div id="cursor-ring" aria-hidden="true" />
                {children}
            </body>
        </html>
    );
}
