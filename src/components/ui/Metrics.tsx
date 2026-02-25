"use client";

import { motion } from "framer-motion";

const metrics = [
    { label: "MVPs Shipped", value: "3", suffix: "" },
    { label: "Avg Delivery", value: "1", suffix: "wk" },
    { label: "Perf Improvement", value: "98", suffix: "%" },
    { label: "Active Partners", value: "12", suffix: "" },
];

export function Metrics() {
    return (
        <section className="py-24 px-6 md:px-12 bg-black border-y border-border">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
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
