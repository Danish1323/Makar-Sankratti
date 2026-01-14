"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FloatingCardProps {
    festival: string;
    state: string;
    theme: string; // Tailwind class for color theme
    slug: string;
    position: { top: string; left: string };
    delay: number;
}

export default function FloatingCard({ festival, state, theme, slug, position, delay }: FloatingCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                delay: delay,
                type: "spring",
                stiffness: 200,
                damping: 20
            }}
            style={{ top: position.top, left: position.left }}
            className="absolute z-10 hidden md:block" // Hidden on mobile for now, handled by grid fallback
        >
            <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: delay * 2
                }}
                className="relative group cursor-pointer perspective-1000"
            >
                <Link href={`/festival/${slug}`}>
                    <div className={`
            w-48 h-32 rounded-xl shadow-2xl 
            transform transition-all duration-500 preserve-3d
            group-hover:rotate-y-12 group-hover:scale-110
            glass backdrop-blur-xl border border-white/40
            flex flex-col items-center justify-center text-center p-4
            bg-gradient-to-br ${theme}
          `}>
                        <h3 className="text-white font-bold text-lg drop-shadow-md">{festival}</h3>
                        <span className="text-white/90 text-sm font-medium">{state}</span>

                        <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs text-white font-bold bg-black/20 px-2 py-1 rounded-full">
                            Explore <ArrowRight className="w-3 h-3" />
                        </div>
                    </div>

                    {/* Card Shine/Glow Effect */}
                    <div className="absolute inset-0 rounded-xl bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none -z-10" />
                </Link>
            </motion.div>
        </motion.div>
    );
}
