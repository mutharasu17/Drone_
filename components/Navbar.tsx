"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const Navbar = () => {
    const { scrollY } = useScroll();
    const scrolled = useRef(false);

    const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
    const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.15]);

    useEffect(() => {
        const update = (v: number) => { scrolled.current = v > 50; };
        const unsub = scrollY.on("change", update);
        return unsub;
    }, [scrollY]);

    const links = [
        { label: "Overview", href: "#overview" },
        { label: "Systems", href: "#systems" },
        { label: "Specs", href: "#specs" },
        { label: "Acquire", href: "#acquire" },
    ];

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 px-8 md:px-12"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        >
            <motion.div
                className="relative flex items-center justify-between py-6"
                style={{
                    borderBottomColor: `rgba(201, 168, 76, ${borderOpacity.get()})`,
                }}
            >
                {/* Animated bg blur on scroll */}
                <motion.div
                    className="absolute inset-0 -mx-8 md:-mx-12"
                    style={{ opacity: bgOpacity }}
                >
                    <div className="absolute inset-0 bg-obsidian/80 backdrop-blur-2xl border-b border-gold/10" />
                </motion.div>

                {/* Logo */}
                <div className="relative flex items-center gap-4 z-10">
                    <div className="relative w-9 h-9">
                        <div className="absolute inset-0 border border-gold/60 rotate-45 animate-spin-slow" />
                        <div className="absolute inset-1 border border-gold/30 rotate-45 animate-counter-spin" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="font-mono text-[10px] font-bold text-gold">V</span>
                        </div>
                    </div>
                    <div>
                        <p className="font-mono text-[8px] tracking-[0.4em] text-silver uppercase">Vortex Aerospace</p>
                        <p className="font-bebas text-lg tracking-widest text-ivory leading-none">PHANTOM</p>
                    </div>
                </div>

                {/* Links */}
                <div className="hidden lg:flex items-center gap-10 relative z-10">
                    {links.map((link) => (
                        <a key={link.label} href={link.href} className="nav-link">
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="relative z-10 flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                        <span className="font-mono text-[8px] tracking-[0.3em] text-gold uppercase">System Online</span>
                    </div>
                    <button id="nav-inquire" className="btn-gold !py-2.5 !px-6 relative z-10">
                        Inquire
                    </button>
                </div>
            </motion.div>
        </motion.nav>
    );
};

export default Navbar;
