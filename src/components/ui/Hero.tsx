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

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
    const geoRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const mXSpring = useSpring(mouseX, { damping: 25, stiffness: 150 });
    const mYSpring = useSpring(mouseY, { damping: 25, stiffness: 150 });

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
            {/* Layer 0: Animated Grid Background */}
            <motion.div
                style={{ y: y4, opacity: useTransform(scrollYProgress, [0, 0.6], [0.15, 0]) }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)
                        `,
                        backgroundSize: "80px 80px",
                    }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_50%,black_100%)]" />
            </motion.div>

            {/* Layer 1: Deep Gradient Mesh (moves DOWN on scroll) */}
            <motion.div
                style={{
                    y: y1,
                    x: useTransform(mXSpring, [-0.5, 0.5], [40, -40]),
                }}
                className="absolute inset-0 z-[1]"
            >
                <div className="absolute top-[-15%] left-[-15%] w-[65%] h-[65%] bg-brand/20 blur-[180px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-15%] right-[-15%] w-[55%] h-[55%] bg-indigo-600/15 blur-[180px] rounded-full" />
                <div className="absolute top-[25%] left-[35%] w-[35%] h-[35%] bg-violet-500/10 blur-[140px] rounded-full" />
            </motion.div>

            {/* Layer 2: Floating Geometric Shapes (moves UP + counter-mouse) */}
            <motion.div
                style={{
                    y: y2,
                    x: useTransform(mXSpring, [-0.5, 0.5], [-60, 60]),
                }}
                className="absolute inset-0 z-[2] pointer-events-none"
            >
                {/* Rotating diamond */}
                <motion.div
                    style={{ rotate: geoRotate }}
                    className="absolute top-[15%] left-[10%] w-16 h-16 border border-white/10 rotate-45"
                />
                {/* Pulsing ring */}
                <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.05, 0.15] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-[25%] right-[15%] w-32 h-32 rounded-full border border-brand/20"
                />
                {/* Floating circle */}
                <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[25%] left-[20%] w-6 h-6 rounded-full bg-brand/10 border border-brand/20"
                />
                {/* Slow spinning cross */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[60%] right-[12%] w-20 h-20 flex items-center justify-center"
                >
                    <div className="absolute w-full h-[1px] bg-white/5" />
                    <div className="absolute w-[1px] h-full bg-white/5" />
                </motion.div>
                {/* Small triangle */}
                <motion.div
                    animate={{ rotate: [-10, 10, -10], y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[35%] right-[25%]"
                >
                    <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[14px] border-b-white/[0.07]" />
                </motion.div>
            </motion.div>

            {/* Layer 3: Orbit Rings (scroll-driven rotation) */}
            <motion.div
                style={{
                    rotate: useTransform(scrollYProgress, [0, 1], [0, 90]),
                    scale: useTransform(scrollYProgress, [0, 0.5], [1, 0.6]),
                    opacity: useTransform(scrollYProgress, [0, 0.6], [0.12, 0]),
                }}
                className="absolute inset-0 z-[3] pointer-events-none flex items-center justify-center"
            >
                <div className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]">
                    <div className="absolute inset-0 rounded-full border border-white/[0.04]" />
                    <div className="absolute inset-[15%] rounded-full border border-brand/[0.06]" />
                    <div className="absolute inset-[30%] rounded-full border border-white/[0.03]" />
                    {/* Orbiting dot - outer */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
                    </motion.div>
                    {/* Orbiting dot - mid (counter direction) */}
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-[15%]"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
                    </motion.div>
                </div>
            </motion.div>

            {/* Layer 4: Floating Particles (mouse-reactive) */}
            <motion.div
                style={{
                    x: useTransform(mXSpring, [-0.5, 0.5], [20, -20]),
                    y: useTransform(mYSpring, [-0.5, 0.5], [20, -20]),
                }}
                className="absolute inset-0 z-[4] pointer-events-none"
            >
                {[
                    { top: "10%", left: "25%", size: 3, dur: 3 },
                    { top: "70%", left: "80%", size: 2, dur: 4 },
                    { top: "30%", left: "70%", size: 4, dur: 3.5 },
                    { top: "80%", left: "15%", size: 2, dur: 5 },
                    { top: "50%", left: "90%", size: 3, dur: 4.5 },
                    { top: "15%", left: "55%", size: 2, dur: 3.2 },
                    { top: "85%", left: "45%", size: 3, dur: 4.8 },
                    { top: "45%", left: "5%", size: 2, dur: 3.8 },
                ].map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-brand"
                        style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
                        animate={{ opacity: [0.1, 0.6, 0.1], scale: [1, 1.5, 1] }}
                        transition={{ duration: p.dur, repeat: Infinity, delay: i * 0.4 }}
                    />
                ))}
            </motion.div>

            {/* Content Layer (3D perspective on scroll + mouse) */}
            <motion.div
                style={{
                    y: y3,
                    opacity,
                    scale,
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
            <div className="absolute inset-0 z-[15] pointer-events-none overflow-hidden">
                <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -skew-x-12"
                />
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
