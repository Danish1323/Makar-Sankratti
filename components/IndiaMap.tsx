"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import FloatingCard from "./FloatingCard";

// Simplified relative positions for the stylized image
const FESTIVALS = [
    {
        id: "lohri",
        festival: "Lohri",
        state: "Punjab",
        slug: "lohri",
        theme: "from-orange-500 to-red-600",
        position: { top: "20%", left: "30%" },
        delay: 0.2,
    },
    {
        id: "bihu",
        festival: "Magh Bihu",
        state: "Assam",
        slug: "bihu",
        theme: "from-red-600 to-yellow-500",
        position: { top: "35%", left: "75%" },
        delay: 0.4,
    },
    {
        id: "sankranti",
        festival: "Makar Sankranti",
        state: "Gujarat",
        slug: "sankranti",
        theme: "from-blue-400 to-cyan-500",
        position: { top: "45%", left: "20%" },
        delay: 0.6,
    },
    {
        id: "pongal",
        festival: "Pongal",
        state: "Tamil Nadu",
        slug: "pongal",
        theme: "from-green-500 to-yellow-400",
        position: { top: "75%", left: "40%" },
        delay: 0.8,
    },
];

export default function IndiaMap() {
    return (
        <div className="relative w-full max-w-4xl mx-auto md:h-[800px] flex items-center justify-center">
            {/* Background Glow */}
            <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-b from-blue-100/50 to-orange-100/50 rounded-full blur-3xl -z-20"
            />

            {/* The Map Image */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative w-full h-full flex items-center justify-center p-8"
            >
                <Image
                    src="/india_map_stylized.png"
                    alt="Stylized Map of India"
                    width={700}
                    height={800}
                    className="object-contain drop-shadow-2xl opacity-90"
                    priority
                />
            </motion.div>

            {/* Desktop Map Cards - Positioned absolutely relative to the container */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Pointer events auto re-enabled on cards themselves via CSS or individually if needed, 
             but we simply let them float on top. 
             Since the container matches map size roughly, % positions work. */}
                {FESTIVALS.map((fest) => (
                    <div className="pointer-events-auto" key={fest.id}>
                        <FloatingCard {...fest} />
                    </div>
                ))}
            </div>

            {/* Mobile Grid Fallback (Visible only on small screens) */}
            <div className="md:hidden absolute inset-0 z-20 flex flex-col gap-4 p-4 overflow-y-auto bg-white/90 backdrop-blur-lg">
                {FESTIVALS.map((dest) => (
                    <Link href={`/festival/${dest.slug}`} key={dest.id}>
                        <div className={`p-4 rounded-xl bg-gradient-to-r ${dest.theme} text-white shadow-lg`}>
                            <div className="font-bold text-lg">{dest.festival}</div>
                            <div className="text-sm opacity-90">{dest.state}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
