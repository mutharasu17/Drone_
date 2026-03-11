"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const HeroSectionVideo = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [loaded, setLoaded] = useState(false);
    const [titleVisible, setTitleVisible] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const videoOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.7, 0.4, 0]);
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // Particle canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId: number;
        const particles: Array<{
            x: number; y: number; vx: number; vy: number;
            size: number; opacity: number; life: number; maxLife: number;
        }> = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const spawn = () => {
            if (particles.length < 80) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: -Math.random() * 0.5 - 0.1,
                    size: Math.random() * 1.5 + 0.3,
                    opacity: 0,
                    life: 0,
                    maxLife: Math.random() * 200 + 100,
                });
            }
        };

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            spawn();

            particles.forEach((p, i) => {
                p.life++;
                p.x += p.vx;
                p.y += p.vy;
                const progress = p.life / p.maxLife;
                p.opacity = progress < 0.2
                    ? progress / 0.2
                    : progress > 0.8
                        ? (1 - progress) / 0.2
                        : 1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity * 0.4})`;
                ctx.fill();

                if (p.life >= p.maxLife) particles.splice(i, 1);
            });

            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    // Custom cursor
    useEffect(() => {
        const dot = document.getElementById("cursor-dot");
        const ring = document.getElementById("cursor-ring");
        if (!dot || !ring) return;

        let ringX = 0, ringY = 0;
        let mouseX = 0, mouseY = 0;

        const move = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;
        };

        const animate = () => {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;
            requestAnimationFrame(animate);
        };
        animate();

        const onEnter = () => {
            dot.style.width = "10px";
            dot.style.height = "10px";
            ring.style.width = "60px";
            ring.style.height = "60px";
            ring.style.borderColor = "rgba(201,168,76,0.8)";
        };
        const onLeave = () => {
            dot.style.width = "6px";
            dot.style.height = "6px";
            ring.style.width = "36px";
            ring.style.height = "36px";
            ring.style.borderColor = "rgba(201,168,76,0.5)";
        };

        document.querySelectorAll("button, a, [data-hover]").forEach((el) => {
            el.addEventListener("mouseenter", onEnter);
            el.addEventListener("mouseleave", onLeave);
        });

        window.addEventListener("mousemove", move);
        return () => window.removeEventListener("mousemove", move);
    }, []);

    useEffect(() => {
        const v = videoRef.current;
        if (v) {
            v.play().catch(() => { });
            v.addEventListener("canplay", () => setLoaded(true));
        }
        const t = setTimeout(() => setTitleVisible(true), 800);
        return () => clearTimeout(t);
    }, []);

    const telemetry = [
        { label: "Altitude", value: "18,500", unit: "M" },
        { label: "Velocity", value: "420", unit: "KM/H" },
        { label: "Range", value: "2,400", unit: "KM" },
        { label: "Uplink", value: "SECURE", unit: "" },
    ];

    return (
        <section
            ref={sectionRef}
            id="hero"
            className="relative h-screen w-full overflow-hidden bg-obsidian"
            aria-label="Hero: PHANTOM Autonomous Combat Platform"
        >
            {/* Particle Canvas */}
            <canvas ref={canvasRef} id="particle-canvas" className="absolute inset-0 z-10" />

            {/* Background Video */}
            <motion.div
                className="absolute inset-0"
                style={{ scale: videoScale, opacity: videoOpacity }}
            >
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                    src="/videos/hero/executioner-tactical-operations.mp4"
                />
            </motion.div>

            {/* Gradient Layers */}
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-transparent to-obsidian/40 z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-obsidian/60 z-10 pointer-events-none" />

            {/* Corner HUD Brackets */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                {/* TL */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="absolute top-20 left-8 w-20 h-20 border-t-2 border-l-2 border-gold/40"
                />
                {/* TR */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3, duration: 0.8 }}
                    className="absolute top-20 right-8 w-20 h-20 border-t-2 border-r-2 border-gold/40"
                />
                {/* BL */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.8 }}
                    className="absolute bottom-8 left-8 w-20 h-20 border-b-2 border-l-2 border-gold/40"
                />
                {/* BR */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="absolute bottom-8 right-8 w-20 h-20 border-b-2 border-r-2 border-gold/40"
                />

                {/* Center crosshair */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8"
                >
                    <div className="absolute top-1/2 left-0 w-full h-px bg-gold/20" />
                    <div className="absolute left-1/2 top-0 h-full w-px bg-gold/20" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 border border-gold/50 rotate-45" />
                </motion.div>
            </div>

            {/* Top Status Bar */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute top-24 left-0 right-0 px-8 md:px-12 flex items-center justify-between z-30"
            >
                {/* LIVE Badge */}
                <div className="flex items-center gap-3 glass px-4 py-2 rounded-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase">Live Telemetry</span>
                    <span className="font-mono text-[9px] text-silver/50">CH-07</span>
                </div>

                {/* Mission Status */}
                <div className="hidden md:flex items-center gap-6 glass px-5 py-2 rounded-sm">
                    <div>
                        <p className="font-mono text-[8px] text-silver/40 uppercase tracking-widest">Mission</p>
                        <p className="font-mono text-[10px] text-gold font-bold">ALPHA-7</p>
                    </div>
                    <div className="w-px h-6 bg-white/10" />
                    <div>
                        <p className="font-mono text-[8px] text-silver/40 uppercase tracking-widest">Status</p>
                        <p className="font-mono text-[10px] text-green-400 font-bold">ACTIVE</p>
                    </div>
                    <div className="w-px h-6 bg-white/10" />
                    <div>
                        <p className="font-mono text-[8px] text-silver/40 uppercase tracking-widest">Threat</p>
                        <p className="font-mono text-[10px] text-red-400 font-bold">MINIMAL</p>
                    </div>
                </div>
            </motion.div>

            {/* Main Content */}
            <motion.div
                style={{ y: contentY, opacity: contentOpacity }}
                className="relative z-30 h-full flex flex-col justify-end pb-20 px-8 md:px-12 max-w-screen-2xl mx-auto"
            >
                <div className="flex flex-col lg:flex-row items-end justify-between gap-12">

                    {/* Left: Hero Text */}
                    <div className="space-y-6 max-w-3xl">
                        {/* Label */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-center gap-4"
                        >
                            <div className="h-px w-12 bg-gold" />
                            <span className="section-label">Vortex Aerospace · Next-Gen Combat Platform</span>
                        </motion.div>

                        {/* Main Title */}
                        <div className="overflow-hidden">
                            <motion.h1
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="font-bebas text-display-xl text-white-gradient leading-none"
                            >
                                PHANTOM
                            </motion.h1>
                        </div>

                        {/* Subtitle */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.4, duration: 0.8 }}
                            className="flex items-start gap-4"
                        >
                            <div className="w-px h-14 bg-gold/30 mt-1 flex-shrink-0" />
                            <div>
                                <p className="text-platinum/70 text-base md:text-lg font-light leading-relaxed font-inter">
                                    Autonomous Aerial Supremacy · Classified Stealth Architecture
                                </p>
                                <p className="text-silver/50 text-sm font-light mt-1 font-inter">
                                    Next-Generation Combat Platform · Investor-Ready
                                </p>
                            </div>
                        </motion.div>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.7, duration: 0.8 }}
                            className="flex flex-wrap gap-4 pt-2"
                        >
                            <button id="cta-deploy" className="btn-gold">
                                <span className="relative z-10">Initiate Deployment</span>
                            </button>
                            <button id="cta-specs" className="btn-ghost">
                                View Specifications
                            </button>
                        </motion.div>
                    </div>

                    {/* Right: Telemetry HUD */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="hidden lg:block"
                    >
                        <div className="glass rounded-sm p-6 w-72 space-y-5">
                            {/* Header */}
                            <div className="flex justify-between items-center pb-3 border-b border-gold/15">
                                <span className="font-mono text-[9px] tracking-[0.3em] text-silver uppercase">Telemetry · Live</span>
                                <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                                    <span className="font-mono text-[8px] text-gold">LOCKED</span>
                                </div>
                            </div>

                            {/* Radar Ring */}
                            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                                {/* Outer ring */}
                                <div className="absolute inset-0 rounded-full border border-gold/20" />
                                {/* Spinning ring */}
                                <div className="absolute inset-2 rounded-full border border-dashed border-gold/30 animate-spin-slow" />
                                {/* Inner ring */}
                                <div className="absolute inset-5 rounded-full border border-gold/15 animate-counter-spin" />
                                {/* Radar sweep */}
                                <div className="absolute inset-0 rounded-full overflow-hidden">
                                    <div
                                        className="absolute inset-0 animate-radar"
                                        style={{
                                            background: "conic-gradient(from 0deg, rgba(201,168,76,0.15) 0deg, transparent 60deg)",
                                        }}
                                    />
                                </div>
                                {/* Cardinal marks */}
                                {[0, 90, 180, 270].map((deg) => (
                                    <div key={deg} className="absolute w-full h-full" style={{ transform: `rotate(${deg}deg)` }}>
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-2 bg-gold/50" />
                                    </div>
                                ))}
                                {/* Center */}
                                <div className="text-center z-10">
                                    <p className="font-mono text-xl font-bold text-gold">247°</p>
                                    <p className="font-mono text-[8px] text-silver/50 tracking-widest">HEADING</p>
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-2">
                                {telemetry.map((t) => (
                                    <div key={t.label} className="bg-white/3 border border-white/5 rounded-sm p-2.5">
                                        <p className="font-mono text-[7px] text-silver/40 uppercase tracking-wider">{t.label}</p>
                                        <p className="font-mono text-xs font-bold text-ivory mt-0.5">
                                            {t.value}
                                            {t.unit && <span className="text-[8px] text-silver/50 ml-1">{t.unit}</span>}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Signal bars */}
                            <div className="flex items-center justify-between pt-1 border-t border-white/5">
                                <span className="font-mono text-[8px] text-silver/40">SIGNAL STRENGTH</span>
                                <div className="flex items-end gap-0.5">
                                    {[3, 5, 7, 9, 11].map((h, i) => (
                                        <div
                                            key={i}
                                            className="w-1.5 rounded-sm"
                                            style={{
                                                height: `${h}px`,
                                                background: i < 4 ? "var(--gold)" : "rgba(255,255,255,0.1)",
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="font-mono text-[8px] tracking-[0.4em] text-silver/40 uppercase">Scroll</span>
                    <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent animate-pulse" />
                </motion.div>
            </motion.div>

            {/* Right side callout tags */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="absolute top-1/2 right-8 hidden xl:flex flex-col gap-3 z-30"
            >
                {[
                    { label: "Stealth Mode", sub: "Active Radar Absorption" },
                    { label: "AI Navigation", sub: "Autonomous Pathfinding" },
                    { label: "Weapons Hot", sub: "Multi-Payload Ready" },
                ].map((tag, i) => (
                    <motion.div
                        key={tag.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2 + i * 0.15, duration: 0.6 }}
                        className="flex items-center gap-3"
                    >
                        <div className="w-12 h-px border-t border-dashed border-gold/30" />
                        <div className="glass px-3 py-1.5 rounded-sm">
                            <p className="font-mono text-[8px] tracking-widest text-gold uppercase">{tag.label}</p>
                            <p className="font-mono text-[7px] text-silver/40 mt-0.5">{tag.sub}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default HeroSectionVideo;
