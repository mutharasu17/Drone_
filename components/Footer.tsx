"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const Footer = () => {
    return (
        <footer id="contact" className="relative bg-exec-carbon border-t border-white/5 py-20 px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16"
                >
                    {/* Brand */}
                    <motion.div variants={fadeInUp} className="md:col-span-2 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-exec-blue flex items-center justify-center">
                                <span className="text-white font-bold text-xl italic">R</span>
                            </div>
                            <div>
                                <p className="font-space text-xs tracking-tighter text-exec-silver">RAJ INDUSTRIES</p>
                                <p className="font-space text-sm font-bold text-white">EXECUTIONER PLATFORM</p>
                            </div>
                        </div>
                        <p className="text-exec-silver/50 text-sm leading-relaxed max-w-xs">
                            Pioneering autonomous aerial dominance. Built for those who demand precision, stealth, and absolute reliability.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-exec-blue animate-pulse" />
                                <span className="font-space text-[10px] text-exec-silver tracking-widest">SYSTEM ONLINE</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Platform Links */}
                    <motion.div variants={fadeInUp} className="space-y-4">
                        <p className="font-space text-[10px] text-exec-silver tracking-[0.3em] uppercase">Platform</p>
                        <ul className="space-y-3">
                            {["Overview", "Specifications", "Autonomy", "Pricing"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-exec-silver/50 hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Support Links */}
                    <motion.div variants={fadeInUp} className="space-y-4">
                        <p className="font-space text-[10px] text-exec-silver tracking-[0.3em] uppercase">Support</p>
                        <ul className="space-y-3">
                            {["Contact", "Procurement", "Documentation", "Export Compliance"].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-exec-silver/50 hover:text-white transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>

                {/* Compliance Badges */}
                <div className="border-t border-white/5 pt-8 mb-8">
                    <div className="flex flex-wrap gap-3">
                        {[
                            "NDAA Compliant",
                            "ISO 9001 Certified",
                            "MIL-SPEC Tested",
                            "ITAR Verified",
                            "EMI/RFI Shielded",
                        ].map((badge) => (
                            <span
                                key={badge}
                                className="text-[9px] font-space tracking-widest text-exec-silver/40 border border-white/5 px-3 py-1 rounded-full uppercase"
                            >
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-white/5 pt-8">
                    <p className="text-[11px] text-exec-silver/30 font-space">
                        © 2026 Raj Industries. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {["Privacy Policy", "Terms of Use", "Export Compliance"].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="text-[11px] text-exec-silver/30 hover:text-exec-silver/70 transition-colors font-space"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
