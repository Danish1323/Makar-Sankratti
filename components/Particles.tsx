"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const DEFAULT_COLORS = ["#FF5733", "#C70039", "#900C3F", "#FFC300", "#DAF7A6", "#33FFBD", "#3385FF"];

export default function Particles({ colors = DEFAULT_COLORS }: { colors?: string[] }) {
    const [items, setItems] = useState<{ id: number; x: number; y: number; color: string; size: number; duration: number; delay: number; sway: number }[]>([]);

    useEffect(() => {
        // Generate random particles
        const newItems = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // %
            y: Math.random() * 100, // %
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5, // 5-15px
            duration: Math.random() * 10 + 10, // 10-20s
            delay: Math.random() * 5,
            sway: Math.random() * 10 - 5
        }));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setItems(newItems);
    }, [colors]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-0">
            {items.map((item) => (
                <motion.div
                    key={item.id}
                    initial={{ y: "110vh", x: `${item.x}vw`, opacity: 0 }}
                    animate={{
                        y: "-10vh",
                        x: [`${item.x}vw`, `${item.x + item.sway}vw`, `${item.x}vw`],
                        opacity: [0, 0.8, 0],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: item.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: item.delay,
                    }}
                    style={{
                        width: item.size,
                        height: item.size,
                        backgroundColor: item.color,
                    }}
                    className="absolute rounded-full blur-[1px]"
                />
            ))}
        </div>
    );
}
