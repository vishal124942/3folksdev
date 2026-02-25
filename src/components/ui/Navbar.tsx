"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./Button";
import { Logo } from "./Logo";

export function Navbar() {
    const { scrollY } = useScroll();

    const backgroundColor = useTransform(
        scrollY,
        [0, 100],
        ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.8)"]
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 100],
        ["blur(0px)", "blur(12px)"]
    );

    const borderOpacity = useTransform(
        scrollY,
        [0, 100],
        ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]
    );

    const navLinks = [
        { name: "Work", href: "#work" },
        { name: "Process", href: "#process" },
        { name: "Team", href: "#team" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            style={{
                backgroundColor,
                backdropFilter: backdropBlur,
                borderColor: borderOpacity
            }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 border-b transition-all duration-300"
        >
            <Link href="/" className="flex items-center gap-3 group">
                <Logo className="group-hover:scale-110 transition-transform duration-300" />
                <span className="font-display font-bold text-xl tracking-tight text-white">3folksdev</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                    Let&apos;s talk
                </Button>
            </div>
        </motion.nav>
    );
}
