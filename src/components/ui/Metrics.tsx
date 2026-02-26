"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const metrics = [
    { label: "MVPs Shipped", value: "3", suffix: "" },
    { label: "Avg Delivery", value: "1", suffix: "wk" },
    { label: "Perf Improvement", value: "98", suffix: "%" },
    { label: "Active Partners", value: "12", suffix: "" },
];

export function Metrics() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const lineScale = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

    return (
        <section ref={sectionRef} className="relative py-24 px-6 md:px-12 bg-black border-y border-border overflow-hidden">
            {/* Parallax accent glow */}
            <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%] bg-brand/5 blur-[120px] rounded-full" />
            </motion.div>

            {/* Animated horizontal line reveal */}
            <motion.div
                style={{ scaleX: lineScale }}
                className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand/30 to-transparent origin-left"
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
                            className="text-center md:text-left"
                        >
                            <div className="flex items-baseline justify-center md:justify-start gap-1 mb-2">
                                <span className="text-4xl md:text-6xl font-display font-bold text-white">
                                    {metric.value}
                                </span>
                                <span className="text-xl md:text-2xl font-display font-bold text-brand">
                                    {metric.suffix}
                                </span>
                            </div>
                            <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-white/40">
                                {metric.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
