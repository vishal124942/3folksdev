"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Ship, LineChart } from "lucide-react";

const steps = [
    {
        id: "01",
        title: "Discover",
        description: "We dive deep into your problem space, identifying opportunities for growth and innovation.",
        icon: Search,
    },
    {
        id: "02",
        title: "Design",
        description: "Crafting beautiful, intuitive interfaces that people actually love using every day.",
        icon: PenTool,
    },
    {
        id: "03",
        title: "Build",
        description: "Reliable, scalable, and fast. Our tech stack is built for the long term with no compromises.",
        icon: Code,
    },
    {
        id: "04",
        title: "Ship",
        description: "Rapid deployment cycles. We get your product into the hands of users faster than the rest.",
        icon: Ship,
    },
    {
        id: "05",
        title: "Improve",
        description: "Execution is just the start. We iterate based on data and feedback to achieve perfection.",
        icon: LineChart,
    },
];

export function Process() {
    return (
        <section id="process" className="py-24 px-6 md:px-12 bg-surface">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block"
                    >
                        How We Work
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl font-display font-bold text-white"
                    >
                        Studio <span className="text-white/40 italic">Pipeline</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-0 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10 hidden md:block -translate-y-1/2 z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative z-10 p-8 flex flex-col items-center text-center group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-black border border-border flex items-center justify-center mb-6 group-hover:border-brand/50 group-hover:bg-brand/10 transition-all duration-300">
                                <step.icon className="w-8 h-8 text-white group-hover:text-brand transition-colors" />
                            </div>
                            <span className="text-xs font-bold text-brand mb-2">{step.id}</span>
                            <h3 className="text-xl font-display font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-sm text-white/50 leading-relaxed">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 p-8 md:p-12 rounded-3xl bg-black border border-border flex flex-col md:flex-row items-center justify-between gap-8"
                >
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-display font-bold text-white mb-4">Collaboration principles</h3>
                        <div className="grid grid-cols-2 gap-4">
                            {["Clean Commits", "Deep Reviews", "Robust Docs", "True Ownership"].map((p) => (
                                <div key={p} className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                                    <span className="text-sm text-white/70">{p}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="w-full md:w-px h-px md:h-24 bg-border" />
                    <div className="text-center md:text-left">
                        <p className="text-lg text-white font-medium mb-1">“We ship as one unit.”</p>
                        <p className="text-sm text-white/40">Zero friction. Maximum speed.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
