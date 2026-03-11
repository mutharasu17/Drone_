"use client";

import { motion } from "framer-motion";
import { scaleIn } from "@/lib/motion";

const SpotlightCTA = () => {
    return (
        <section className="relative py-32 px-4 md:px-8 bg-black overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scaleIn}
                    className="relative group bg-exec-carbon border border-white/5 rounded-[3rem] p-12 md:p-24 overflow-hidden text-center"
                >
                    {/* Animated Light Sweep */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-exec-blue/10 to-transparent translate-x-[-100%] translate-y-[-100%] rotate-45 animate-glow-sweep" />
                    </div>

                    <div className="relative z-10 space-y-8">
                        <div className="flex justify-center">
                            <div className="w-16 h-16 rounded-full bg-exec-blue/20 flex items-center justify-center border border-exec-blue/40">
                                <div className="w-2 h-2 rounded-full bg-exec-blue animate-ping" />
                            </div>
                        </div>

                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter max-w-2xl mx-auto">
                            Ready to secure your airspace dominance?
                        </h2>

                        <p className="text-exec-silver/60 text-lg md:text-xl max-w-xl mx-auto">
                            Our specialists are ready to guide you through procurement, integration, and deployment protocols.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6 pt-4">
                            <button className="btn-primary scale-110 !px-12 !py-4 shadow-[0_0_30px_rgba(0,123,255,0.3)]">
                                Connect with Operations
                            </button>
                        </div>
                    </div>

                    {/* HUD Accents */}
                    <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-white/20 rounded-tl-2xl" />
                    <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-white/20 rounded-tr-2xl" />
                    <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-white/20 rounded-bl-2xl" />
                    <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-white/20 rounded-br-2xl" />
                </motion.div>
            </div>
        </section>
    );
};

export default SpotlightCTA;
