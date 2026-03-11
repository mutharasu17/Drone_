"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Feature } from "@/data/droneData";

interface Props {
    feature: Feature;
    index: number;
}

const FeatureScrolly = ({ feature, index }: Props) => {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1.08, 1, 1, 1.08]);
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
    const textY = useTransform(scrollYProgress, [0, 0.5, 1], ["40px", "0px", "-20px"]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const isLeft = feature.align === "left";
    const isRight = feature.align === "right";
    const isCenter = feature.align === "center";

    return (
        <section
            ref={ref}
            id={feature.id}
            className="relative min-h-[110vh] w-full flex items-center justify-center overflow-hidden"
            aria-label={`Feature: ${feature.title}`}
        >
            {/* Parallax Video */}
            <motion.div style={{ scale, y }} className="absolute inset-0 w-full h-full">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                    style={{ opacity: 0.4 }}
                    src={feature.video}
                />
            </motion.div>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/40 to-obsidian/90 pointer-events-none" />
            <div
                className={`absolute inset-0 pointer-events-none ${isLeft
                        ? "bg-gradient-to-r from-obsidian/80 via-transparent to-transparent"
                        : isRight
                            ? "bg-gradient-to-l from-obsidian/80 via-transparent to-transparent"
                            : "bg-gradient-to-r from-obsidian/50 via-transparent to-obsidian/50"
                    }`}
            />

            {/* Large Index Number */}
            <div className="absolute top-12 left-8 md:left-16 select-none pointer-events-none">
                <span
                    className="font-bebas leading-none"
                    style={{
                        fontSize: "clamp(6rem, 18vw, 18rem)",
                        color: "transparent",
                        WebkitTextStroke: "1px rgba(201,168,76,0.08)",
                    }}
                >
                    0{index + 1}
                </span>
            </div>

            {/* Gold horizontal line accent */}
            <motion.div
                style={{ opacity }}
                className={`absolute ${isCenter ? "top-1/4 left-0 right-0" : isLeft ? "left-0 top-1/2 w-1/3" : "right-0 top-1/2 w-1/3"} h-px`}
            >
                <div className="gold-line w-full" />
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ opacity: textOpacity, y: textY }}
                className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 py-24"
            >
                <div
                    className={`flex flex-col gap-6 max-w-2xl ${isCenter ? "mx-auto items-center text-center" : isRight ? "ml-auto items-end text-right" : "items-start text-left"
                        }`}
                >
                    {/* Label */}
                    <div className={`flex items-center gap-4 ${isCenter ? "justify-center" : isRight ? "justify-end" : ""}`}>
                        {!isRight && <div className="h-px w-10 bg-gold" />}
                        <span className="section-label">{feature.id} · System</span>
                        {isRight && <div className="h-px w-10 bg-gold" />}
                    </div>

                    {/* Title */}
                    <h2
                        className="font-bebas text-display-lg text-white-gradient leading-none"
                    >
                        {feature.title}
                    </h2>

                    {/* Subtitle */}
                    <p className="font-inter text-platinum/60 text-lg font-light leading-relaxed max-w-lg">
                        {feature.subtitle}
                    </p>

                    {/* Stat chips */}
                    <div className={`flex flex-wrap gap-3 pt-2 ${isCenter ? "justify-center" : isRight ? "justify-end" : ""}`}>
                        {feature.stats?.map((stat) => (
                            <div key={stat.label} className="glass-white px-4 py-2 rounded-sm">
                                <p className="font-mono text-[8px] text-silver/50 uppercase tracking-widest">{stat.label}</p>
                                <p className="font-mono text-sm font-bold text-gold">{stat.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className={`pt-2 flex ${isCenter ? "justify-center" : isRight ? "justify-end" : ""}`}>
                        <div className="group flex items-center gap-3 cursor-pointer" data-hover>
                            <div className="w-10 h-10 border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </div>
                            <span className="font-mono text-[9px] tracking-widest text-silver/50 group-hover:text-gold transition-colors uppercase">
                                Explore Technology
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Bottom separator */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </section>
    );
};

export default FeatureScrolly;
