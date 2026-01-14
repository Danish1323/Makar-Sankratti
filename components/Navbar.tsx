"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4 glass"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-4 group">
                    <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-itm-blue bg-white p-1 transition-transform group-hover:scale-105">
                        <Image
                            src="/isu_logo.webp"
                            alt="ITM Skills University Logo"
                            width={48}
                            height={48}
                            className="object-contain"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-itm-blue font-bold text-lg leading-tight">
                            ITM Skills University
                        </span>
                        <span className="text-itm-orange font-medium text-sm tracking-wide">
                            Festivals of India
                        </span>
                    </div>
                </Link>

                {/* Optional: Add navigation links here if needed later */}
                <div className="hidden md:flex gap-6">
                    <span className="text-sm font-semibold text-gray-600">Celebrating Harvest</span>
                </div>
            </div>
        </motion.nav>
    );
}
