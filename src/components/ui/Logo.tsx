"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
    return (
        <div className={cn("relative flex items-center justify-center group/logo", className)}>
            <svg
                width="44"
                height="44"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-[0_0_10px_rgba(59,130,246,0.2)]"
            >
                {/* Shard 1: Top Right (Main color) */}
                <motion.path
                    d="M50 10 L85 45 L50 45 Z"
                    fill="#3b82f6"
                    initial={{ opacity: 0, scale: 0.5, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
                {/* Shard 2: Left (Muted / Transparent) */}
                <motion.path
                    d="M15 50 L50 15 L50 85 Z"
                    fill="#3b82f6"
                    fillOpacity="0.2"
                    stroke="#3b82f6"
                    strokeWidth="1"
                    strokeOpacity="0.4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                />
                {/* Shard 3: Bottom Right (Accent) */}
                <motion.path
                    d="M50 55 L85 55 L50 90 Z"
                    fill="#3b82f6"
                    fillOpacity="0.5"
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                />

                {/* Center Technical Core */}
                <motion.rect
                    x="48"
                    y="43"
                    width="4"
                    height="14"
                    fill="white"
                    fillOpacity="0.8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                />
            </svg>

            {/* Background technical grid accent */}
            <div className="absolute inset-0 border border-white/5 rotate-45 scale-75 opacity-0 group-hover/logo:opacity-100 group-hover/logo:scale-100 transition-all duration-700 pointer-events-none" />
        </div>
    );
}
