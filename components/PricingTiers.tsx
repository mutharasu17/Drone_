"use client";

import { motion } from "framer-motion";
import { pricingTiers } from "@/data/droneData";
import { fadeInUp, staggerContainer } from "@/lib/motion";

const PricingTiers = () => {
    return (
        <section id="specs" className="relative py-32 px-4 md:px-8 bg-black">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-4">
                    <p className="font-space text-exec-blue text-xs tracking-[0.4em] uppercase">Procurement</p>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Institutional Pricing</h2>
                </div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {pricingTiers.map((tier, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp}
                            className={`relative overflow-hidden group glass-card p-10 flex flex-col gap-8 transition-all duration-500 hover:border-white/30 hover:-translate-y-2 ${tier.highlight ? "border-exec-blue/30 lg:scale-105" : "border-white/10"
                                }`}
                        >
                            {tier.highlight && (
                                <div className="absolute top-0 right-0">
                                    <div className="bg-exec-blue text-[10px] font-space px-4 py-1 skew-x-[-20deg] translate-x-2">
                                        RECOMMENDED
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <span className="text-[10px] font-space text-exec-silver tracking-widest uppercase">
                                    {tier.name}
                                </span>
                                <h3 className="text-3xl font-bold">{tier.price}</h3>
                                <p className="text-[10px] text-exec-silver/60">PER UNIT / ANNUAL ALLOCATION</p>
                            </div>

                            <ul className="space-y-4 flex-grow">
                                {tier.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-3 text-sm text-exec-silver/80">
                                        <span className="text-exec-blue mt-1">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-xl font-space text-xs tracking-widest uppercase transition-all ${tier.highlight
                                    ? "bg-exec-blue text-white shadow-[0_0_20px_rgba(0,123,255,0.2)] hover:bg-exec-blue/80"
                                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                                }`}>
                                {tier.name === "RESEARCH" ? "Request Quote" : "Select Tier"}
                            </button>
                        </motion.div>
                    ))}
                </motion.div>

                <p className="text-center text-xs text-exec-silver/40 font-light max-w-2xl mx-auto italic">
                    Pricing subject to volume, customization, and export compliance requirements. Subject to ITAR regulations. End-user verification required for all purchases.
                </p>
            </div>
        </section>
    );
};

export default PricingTiers;
