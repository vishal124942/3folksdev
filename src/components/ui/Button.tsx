"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isMagnetic = true, ...props }, ref) => {
        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const springConfig = { damping: 15, stiffness: 150 };
        const springX = useSpring(x, springConfig);
        const springY = useSpring(y, springConfig);

        const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (!isMagnetic) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const distanceX = e.clientX - centerX;
            const distanceY = e.clientY - centerY;

            x.set(distanceX * 0.35);
            y.set(distanceY * 0.35);
        };

        const handleMouseLeave = () => {
            x.set(0);
            y.set(0);
        };

        const variants = {
            primary: "bg-brand text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] border-transparent",
            secondary: "bg-surface text-white border-border hover:bg-white/5",
            outline: "bg-transparent border-border text-white hover:bg-white/5",
            ghost: "bg-transparent border-transparent text-white hover:bg-white/5",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg font-medium",
        };

        return (
            <motion.button
                ref={ref}
                style={{ x: springX, y: springY }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-full border transition-all duration-300 active:scale-95 group overflow-hidden",
                    variants[variant],
                    sizes[size],
                    className
                )}
                disabled={props.disabled}
                onClick={props.onClick}
                type={props.type || "button"}
            >
                {variant === "primary" && (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        {/* Forward Sweep */}
                        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                        {/* Backward Sweep */}
                        <div className="absolute inset-0 translate-x-full group-hover:-translate-x-full transition-transform duration-1000 delay-150 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                    </>
                )}
                <span className="relative z-10">{props.children}</span>
            </motion.button>
        );
    }
);

Button.displayName = "Button";
