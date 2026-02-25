"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface ProjectCardProps {
    title: string;
    category: string;
    description: string;
    image?: string;
    video?: string;
    tags: string[];
    link?: string;
    className?: string;
}

export function ProjectCard({ title, category, description, image, video, tags, link, className }: ProjectCardProps) {
    const [isExpanded, setIsExpanded] = React.useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isExpanded) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Close on Escape key
    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsExpanded(false);
        };
        if (isExpanded) {
            window.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [isExpanded]);

    const CardContent = (
        <motion.div
            layoutId={`card-${title}`}
            onClick={() => setIsExpanded(true)}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={cn(
                "group relative flex flex-col w-full h-[450px] rounded-2xl bg-surface border border-border overflow-hidden transition-all duration-300 hover:border-brand/50 cursor-pointer",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-brand/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image/Video Container */}
            <div className="relative w-full h-[280px] overflow-hidden bg-neutral-900">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10" />

                {/* Media with counter-parallax depth */}
                <motion.div
                    className="w-full h-full"
                    style={{
                        x: useTransform(mouseXSpring, [-0.5, 0.5], [15, -15]),
                        y: useTransform(mouseYSpring, [-0.5, 0.5], [15, -15]),
                        scale: 1.1 // Give room for movement
                    }}
                >
                    {video ? (
                        <video
                            src={video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    ) : image ? (
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-neutral-900 animate-pulse" />
                    )}
                </motion.div>
            </div>

            {/* Content */}
            <div className="relative z-20 flex flex-col flex-1 p-6">
                <div className="flex items-center gap-2 mb-2">
                    {tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] font-bold tracking-widest uppercase text-brand">
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-brand transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-white/60 line-clamp-2 mb-auto">
                    {description}
                </p>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-xs font-medium text-white/40">{category}</span>
                    <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all duration-300 text-white">
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        >
                            <path
                                d="M1 13L13 1M13 1H4M13 1V10"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Bidirectional Light sweep effects */}
            {/* Forward sweep */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none z-30" />
            {/* Backward sweep (Delayed) */}
            <div className="absolute inset-0 translate-x-full group-hover:-translate-x-full transition-transform duration-1000 delay-300 bg-gradient-to-r from-transparent via-brand/20 to-transparent pointer-events-none z-30" />
        </motion.div>
    );

    return (
        <>
            {link && !isExpanded ? (
                <div className="w-full">{CardContent}</div>
            ) : CardContent}

            <AnimatePresence>
                {isExpanded && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsExpanded(false)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                        />

                        <motion.div
                            layoutId={`card-${title}`}
                            className="relative w-full max-w-5xl h-fit max-h-[90vh] bg-surface rounded-3xl border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl"
                        >
                            <button
                                onClick={() => setIsExpanded(false)}
                                className="absolute top-6 right-6 z-50 p-2 rounded-full bg-black/50 border border-white/10 text-white hover:bg-white hover:text-black transition-all"
                            >
                                <X size={20} />
                            </button>

                            {/* Large Media Preview */}
                            <div className="w-full md:w-3/5 min-h-[300px] md:min-h-full bg-neutral-900 overflow-hidden relative">
                                {video ? (
                                    <video
                                        src={video}
                                        autoPlay
                                        loop
                                        muted
                                        controls
                                        playsInline
                                        className="w-full h-full object-contain md:object-cover"
                                    />
                                ) : image ? (
                                    <Image
                                        src={image}
                                        alt={title}
                                        fill
                                        className="object-cover"
                                        priority
                                        sizes="(max-width: 768px) 100vw, 60vw"
                                    />
                                ) : null}
                                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none z-10" />
                            </div>

                            {/* Details */}
                            <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col overflow-y-auto">
                                <span className="text-xs font-bold tracking-[0.3em] uppercase text-brand mb-4">
                                    {category}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                    {title}
                                </h2>
                                <p className="text-white/60 text-lg leading-relaxed mb-8 text-wrap">
                                    {description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-10">
                                    {tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest uppercase text-white/40">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto">
                                    {link ? (
                                        <a
                                            href={link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-brand text-white font-bold hover:scale-105 transition-transform group"
                                        >
                                            Visit Website
                                            <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 14 14"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                            >
                                                <path
                                                    d="M1 13L13 1M13 1H4M13 1V10"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </a>
                                    ) : (
                                        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 italic text-white/40 text-sm">
                                            Live demo coming soon
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
