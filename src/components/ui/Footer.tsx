"use client";

import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 px-6 md:px-12 bg-black border-t border-border">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-3">
                    <Logo className="scale-75" />
                    <span className="font-display font-bold tracking-tight text-white/80">3folksdev</span>
                </div>

                <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/40">
                    <Link href="#work" className="hover:text-brand transition-colors">Work</Link>
                    <Link href="#process" className="hover:text-brand transition-colors">Process</Link>
                    <Link href="#team" className="hover:text-brand transition-colors">Team</Link>
                    <Link href="#contact" className="hover:text-brand transition-colors">Contact</Link>
                </div>

                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                    © {currentYear} 3folksdev. Built for excellence.
                </p>
            </div>
        </footer>
    );
}
