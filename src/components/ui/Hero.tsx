"use client";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { Button } from "./Button";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mXSpring = useSpring(mouseX, { damping: 20, stiffness: 200 });
    const mYSpring = useSpring(mouseY, { damping: 20, stiffness: 200 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set((clientX / innerWidth) - 0.5);
        mouseY.set((clientY / innerHeight) - 0.5);
    };

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden bg-black"
        >
            {/* Parallax Layer 1: Background Gradient Mesh */}
            <motion.div
                style={{
                    y: y1,
                    x: useTransform(mXSpring, [-0.5, 0.5], [30, -30]),
                }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand/20 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[150px] rounded-full" />
                <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-blue-400/10 blur-[120px] rounded-full" />
            </motion.div>

            {/* Parallax Layer 2: Mid Floating Shapes (Backward Movement) */}
            <motion.div
                style={{
                    y: y2,
                    x: useTransform(mXSpring, [-0.5, 0.5], [-50, 50]),
                }}
                className="absolute inset-0 z-10 pointer-events-none"
            >
                <div className="absolute top-[20%] left-[15%] w-12 h-12 rounded-full border border-white/10" />
                <div className="absolute bottom-[20%] right-[20%] w-24 h-24 rounded-full border border-white/5" />
                <div className="absolute top-[40%] right-[10%] w-32 h-32 rounded-full bg-gradient-to-br from-brand/5 to-transparent blur-2xl" />
            </motion.div>

            {/* Content Layer (Subtle Forward Movement) */}
            <motion.div
                style={{
                    y: y3,
                    opacity,
                    x: useTransform(mXSpring, [-0.5, 0.5], [15, -15]),
                    rotateX: useTransform(mYSpring, [-0.5, 0.5], [5, -5]),
                    rotateY: useTransform(mXSpring, [-0.5, 0.5], [-5, 5]),
                }}
                className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex items-center gap-2 mb-6 px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
                >
                    <span className="w-2 h-2 rounded-full bg-brand animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                        Small Team. Big Impact.
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.1] tracking-tight text-white"
                >
                    We build products that <span className="text-brand">feel premium.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl text-balance"
                >
                    3folksdev is a small studio specializing in high-end design, AI-powered automation,
                    and building robust web apps for forward-thinking brands.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center gap-6"
                >
                    <Button size="lg" className="w-full sm:w-auto">
                        View Work
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                        Let&apos;s Build
                    </Button>
                </motion.div>
            </motion.div>

            {/* Symmetrical Light Sweep Background Effects */}
            <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden">
                {/* Forward Sweep */}
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12"
                />
                {/* Backward Sweep */}
                <motion.div
                    animate={{ x: ["100%", "-100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5, delay: 1.5 }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-brand/[0.03] to-transparent -skew-x-12"
                />
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            >
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-brand to-transparent" />
            </motion.div>
        </div>
    );
}
