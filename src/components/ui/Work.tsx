"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const headingX = useTransform(scrollYProgress, [0, 0.3], [-30, 0]);
    const headingOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

    return (
        <section ref={sectionRef} id="work" className="relative py-24 px-6 md:px-12 bg-black overflow-hidden">
            {/* Parallax background glow */}
            <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-brand/5 blur-[150px] rounded-full" />
                <div className="absolute bottom-[10%] left-[-10%] w-[30%] h-[30%] bg-indigo-600/5 blur-[120px] rounded-full" />
            </motion.div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        style={{ x: headingX, opacity: headingOpacity }}
                        className="max-w-2xl"
                    >
                        <span className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block">
                            Selected Work
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
                            We build digital products that <span className="text-white/40 italic">matter.</span>
                        </h2>
                    </motion.div>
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
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
                        >
                            <ProjectCard {...project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
