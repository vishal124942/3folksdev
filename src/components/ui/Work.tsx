"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

const projects = [
    {
        title: "Frontend Seven",
        category: "User Interface",
        description: "A high-performance frontend platform built with Next.js and Vercel for modern web applications. Focuses on ultra-fast load times, fluid animations, and a developer-first experience for scaling complex interfaces.",
        tags: ["Next.js", "Vercel", "UI/UX", "Animation"],
        image: "/projects/IDP.png",
        link: "https://frontend-seven-lovat-86.vercel.app/",
    },
    {
        title: "Number7 AI",
        category: "Artificial Intelligence",
        description: "AI-driven platform focused on intelligent data processing and autonomous agent coordination. Built to handle massive datasets and deliver real-time insights through sophisticated LLM integrations.",
        tags: ["AI", "LLMs", "Automation", "Data"],
        image: "/projects/number7ai.png",
        link: "https://number7ai.com/",
    },
    {
        title: "Godman Capital",
        category: "Fintech",
        description: "Sophisticated investment management system featuring real-time analytics and predictive modeling. Provides a secure and intuitive interface for complex financial operations and stakeholder reporting.",
        tags: ["Fintech", "Data", "Analytics", "Security"],
        video: "/projects/godman_capital.mp4",
    },
];

export function Work() {
    return (
        <section id="work" className="py-24 px-6 md:px-12 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block"
                        >
                            Selected Work
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6"
                        >
                            We build digital products that <span className="text-white/40 italic">matter.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/50 text-base max-w-sm mb-2"
                    >
                        From AI-driven automation systems to high-performance dashboards, we ship quality code with a designer&apos;s touch.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <ProjectCard {...project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
