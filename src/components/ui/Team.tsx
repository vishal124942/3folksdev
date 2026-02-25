"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin } from "lucide-react";
import Image from "next/image";

const team = [
    {
        name: "Lalit Lodhi",
        role: "AI/ML Engineer at NovelPatterns",
        bio: "Specializing in training custom ML models and scaling them through high-performance full-stack architectures. Expert in bridging frontier AI with production-grade system design.",
        skills: ["AI Infra", "Model Training", "Full-stack", "System Design"],
        image: "/team/lalit.jpeg",
        linkedin: "https://www.linkedin.com/in/lalit-lodhi-467677201",
    },
    {
        name: "Adarsh Kumar Jha",
        role: "AI/ML Engineer at NovelPatterns",
        bio: "Focusing on LLM-driven agentic workflows and robust full-stack integration. Crafting intelligent systems that leverage RAG and data-driven insights for complex web applications.",
        skills: ["LLMs", "RAG", "Python", "Full-stack"],
        image: "/team/adarsh.jpeg",
        linkedin: "https://www.linkedin.com/in/adarsh-kumar-jha-306b81245/",
    },
    {
        name: "Vishal Verma",
        role: "AI/ML Engineer at NovelPatterns",
        bio: "Expert in deep learning model fine-tuning and building sentient, interactive full-stack experiences. Focused on deploying sophisticated AI logic for high-end digital products.",
        skills: ["Deep Learning", "AUI", "Full-stack", "PyTorch"],
        image: "/team/vishal.jpeg",
        linkedin: "https://www.linkedin.com/in/vishal-verma-355a9b1b4/",
    },
];

export function Team() {
    return (
        <section id="team" className="py-24 px-6 md:px-12 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-xl">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block"
                        >
                            The People
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
                        >
                            Small team, <span className="text-white/40 italic">studio focus.</span>
                        </motion.h2>
                    </div>
                    <p className="text-white/50 max-w-sm mb-2">
                        We work as one unit, owning every line of code and every pixel from start to finish.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group p-8 rounded-3xl bg-surface border border-border hover:border-brand/40 transition-all duration-500"
                        >
                            <div className="relative w-full aspect-[4/5] rounded-3xl bg-neutral-900 border border-border mb-8 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                            </div>

                            <h3 className="text-2xl font-display font-bold text-white mb-1">{member.name}</h3>
                            <p className="text-brand text-sm font-bold uppercase tracking-widest mb-4">{member.role}</p>
                            <p className="text-white/60 mb-8 leading-relaxed">
                                {member.bio}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {member.skills.map((skill) => (
                                    <span key={skill} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold text-white/50">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-4 border-t border-border pt-6">
                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                                    <Linkedin className="w-4 h-4 text-white/30 hover:text-brand cursor-pointer transition-colors" />
                                </a>
                                <Twitter className="w-4 h-4 text-white/30 hover:text-white cursor-pointer transition-colors" />
                                <Github className="w-4 h-4 text-white/30 hover:text-white cursor-pointer transition-colors" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
