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

                    <div className="p-8 md:p-12 rounded-3xl bg-surface border border-border">
                        <h3 className="text-2xl font-display font-bold text-white mb-8">Start a project</h3>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Your Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full bg-black border border-border rounded-xl px-6 py-4 text-white focus:border-brand focus:ring-0 transition-colors outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Your Email</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full bg-black border border-border rounded-xl px-6 py-4 text-white focus:border-brand focus:ring-0 transition-colors outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30">Project Details</label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us about what you&apos;re building..."
                                    className="w-full bg-black border border-border rounded-xl px-6 py-4 text-white focus:border-brand focus:ring-0 transition-colors outline-none resize-none"
                                />
                            </div>
                            <Button size="lg" className="w-full py-5">
                                Send Inquiry
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
