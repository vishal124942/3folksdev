"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Home, Briefcase, Users, Mail, Settings, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

export function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setIsOpen((open) => !open);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const items = [
        { label: "Go to Home", icon: Home, href: "#" },
        { label: "View Work", icon: Briefcase, href: "#work" },
        { label: "How We Work", icon: Settings, href: "#process" },
        { label: "Meet the Team", icon: Users, href: "#team" },
        { label: "Start a Project", icon: Mail, href: "#contact" },
    ];

    const filteredItems = items.filter((item) =>
        item.label.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (href: string) => {
        setIsOpen(false);
        window.location.hash = href;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="relative w-full max-w-xl bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
                            <Search className="w-5 h-5 text-white/30" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Type a command or search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="flex-1 bg-transparent border-none text-white focus:ring-0 outline-none text-base"
                            />
                            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5 border border-white/10">
                                <span className="text-[10px] font-bold text-white/40">ESC</span>
                            </div>
                        </div>

                        <div className="p-2 max-h-[400px] overflow-y-auto">
                            {filteredItems.length > 0 ? (
                                <div className="space-y-1">
                                    {filteredItems.map((item) => (
                                        <button
                                            key={item.label}
                                            onClick={() => handleSelect(item.href)}
                                            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group text-left"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-black border border-border flex items-center justify-center group-hover:bg-brand/10 group-hover:border-brand/30 transition-all">
                                                <item.icon className="w-4 h-4 text-white/40 group-hover:text-brand" />
                                            </div>
                                            <span className="flex-1 text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                                                {item.label}
                                            </span>
                                            <span className="text-[10px] items-center gap-1 flex text-white/10 group-hover:text-brand/50 font-bold uppercase tracking-widest">
                                                Jump <Laptop className="w-3 h-3" />
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center">
                                    <p className="text-sm text-white/40 italic">No results found for &quot;{search}&quot;</p>
                                </div>
                            )}
                        </div>

                        <div className="px-6 py-4 border-t border-border bg-black/50 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 text-[10px] font-bold text-white/30">
                                    <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">↑↓</span>
                                    Navigate
                                </div>
                                <div className="flex items-center gap-1 text-[10px] font-bold text-white/30">
                                    <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">ENTER</span>
                                    Select
                                </div>
                            </div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand/40">3folksdev Studio</p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
