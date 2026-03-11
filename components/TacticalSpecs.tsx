"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { specs } from "@/data/droneData";

const TacticalSpecs = () => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const lineWidth = useTransform(scrollYProgress, [0.1, 0.4], ["0%", "100%"]);

    return (
        <section ref={ref} id="overview" className="relative py-40 px-8 md:px-12 bg-carbon overflow-hidden">
            {/* Background accent */}
            <div className="absolute inset-0 bg-gradient-radial from-gold/3 via-transparent to-transparent pointer-events-none" />

            {/* Decorative large text */}
            <div className="absolute top-0 right-0 select-none pointer-events-none overflow-hidden">
                <span
                    className="font-bebas leading-none"
                    style={{
                        fontSize: "clamp(8rem, 22vw, 22rem)",
                        color: "transparent",
                        WebkitTextStroke: "1px rgba(201,168,76,0.04)",
                    }}
                >
                    SPECS
                </span>
            </div>

            <div className="max-w-7xl mx-auto space-y-20 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex items-center gap-4"
                        >
                            <div className="h-px w-10 bg-gold" />
                            <span className="section-label">Performance · Engineering</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="font-bebas text-display-md text-white-gradient"
                        >
                            Tactical Specifications
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="font-inter text-silver/50 max-w-xs text-sm leading-relaxed"
                    >
                        Every parameter engineered to exceed the demands of modern combat operations and classified missions.
                    </motion.p>
                </div>

                {/* Animated gold line */}
                <div className="h-px bg-white/5 overflow-hidden">
                    <motion.div style={{ width: lineWidth }} className="h-full bg-gradient-to-r from-gold to-gold/30" />
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
                    {specs.map((spec, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.07 }}
                            className="group relative bg-carbon p-8 md:p-10 space-y-3 hover:bg-smoke transition-colors duration-500 overflow-hidden"
                        >
                            {/* Hover gold accent */}
                            <div className="absolute bottom-0 left-0 h-px w-0 bg-gold group-hover:w-full transition-all duration-700" />

                            <p className="font-mono text-[9px] text-silver/40 tracking-widest uppercase">{spec.label}</p>
                            <div className="flex items-end gap-2">
                                <p className="font-bebas text-5xl md:text-6xl text-white-gradient group-hover:text-gold-gradient transition-all duration-500">
                                    {spec.value}
                                </p>
                            </div>
                            {spec.unit && (
                                <p className="font-inter text-xs text-silver/40 font-light">{spec.unit}</p>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Bottom note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-center font-mono text-[9px] text-silver/25 tracking-widest uppercase"
                >
                    All specifications subject to operational configuration · Classified variants available
                </motion.p>
            </div>
        </section>
    );
};

export default TacticalSpecs;
