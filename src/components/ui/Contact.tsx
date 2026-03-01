"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./Button";
import { Copy, Check } from "lucide-react";

export function Contact() {
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedPhone, setCopiedPhone] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText("3folksdev@gmail.com");
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
    };

    const copyPhone = () => {
        navigator.clipboard.writeText("+91 7377237009");
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 2000);
    };

    return (
        <section id="contact" className="py-24 px-6 md:px-12 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-xs font-bold uppercase tracking-widest text-brand mb-4 block"
                        >
                            Get in Touch
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-6xl font-display font-bold text-white mb-10 leading-tight"
                        >
                            Have a piece of <span className="text-white/40 italic">magic</span> in mind?
                        </motion.h2>

                        <div className="space-y-12">
                            <div className="flex flex-col gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-white/30">Email us</span>
                                <button
                                    onClick={copyEmail}
                                    className="group flex items-center gap-4 text-2xl md:text-3xl font-display font-bold text-white hover:text-brand transition-colors w-fit"
                                >
                                    3folksdev@gmail.com
                                    <div className="relative w-6 h-6">
                                        <AnimatePresence mode="wait">
                                            {copiedEmail ? (
                                                <motion.div
                                                    key="check"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Check className="w-6 h-6 text-brand" />
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="copy"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Copy className="w-6 h-6 text-white/30 group-hover:text-brand transition-colors" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-white/30">Call us</span>
                                <button
                                    onClick={copyPhone}
                                    className="group flex items-center gap-4 text-2xl md:text-3xl font-display font-bold text-white hover:text-brand transition-colors w-fit"
                                >
                                    +91 7377237009
                                    <div className="relative w-6 h-6">
                                        <AnimatePresence mode="wait">
                                            {copiedPhone ? (
                                                <motion.div
                                                    key="check"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Check className="w-6 h-6 text-brand" />
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="copy"
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.8 }}
                                                >
                                                    <Copy className="w-6 h-6 text-white/30 group-hover:text-brand transition-colors" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </button>
                            </div>

                            <div className="flex flex-col gap-6">
                                <span className="text-xs font-bold uppercase tracking-widest text-white/30 text-balance">Project inquiry checklist</span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Defined business goals",
                                        "A realistic timeline",
                                        "Budget range for quality",
                                        "A desire for the premium"
                                    ].map((item) => (
                                        <div key={item} className="flex items-center gap-3">
                                            <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center">
                                                <Check className="w-3 h-3 text-brand" />
                                            </div>
                                            <span className="text-sm text-white/60">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 rounded-3xl bg-surface border border-border flex flex-col justify-center items-center text-center">
                        <h3 className="text-3xl font-display font-bold text-white mb-4">Let&apos;s talk</h3>
                        <p className="text-white/60 mb-10 max-w-sm">
                            Ready to build something premium? Give us a call directly to discuss your project.
                        </p>

                        <a
                            href="tel:+917377237009"
                            className="group relative inline-flex items-center justify-center gap-4 px-8 py-6 bg-brand text-white rounded-2xl font-bold text-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.4)]"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="relative z-10 animate-pulse"
                            >
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                <path d="M14.05 2a9 9 0 0 1 8 7.94" />
                                <path d="M14.05 6A5 5 0 0 1 18 10" />
                            </svg>
                            <span className="relative z-10 tracking-widest">+91 7377237009</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
