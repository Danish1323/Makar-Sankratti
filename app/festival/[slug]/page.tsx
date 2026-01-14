import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles, Flame, Sun, BookOpen } from "lucide-react";
import { festivals } from "@/lib/data";
import Particles from "@/components/Particles";
import * as motion from "framer-motion/client";

export async function generateStaticParams() {
    return Object.keys(festivals).map((slug) => ({ slug }));
}

export default async function FestivalPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const festival = festivals[params.slug as keyof typeof festivals];

    if (!festival) {
        notFound();
    }

    // Extract colors from theme or define standard palette for each
    const themeColors = festival.id === 'lohri' ? ["#ea580c", "#dc2626", "#fca5a5"] :
        festival.id === 'pongal' ? ["#ca8a04", "#16a34a", "#fef08a"] :
            festival.id === 'sankranti' ? ["#0ea5e9", "#2563eb", "#bae6fd"] :
                ["#dc2626", "#b45309", "#fcd34d"]; // Bihu

    return (
        <div className={`min-h-screen bg-gradient-to-br ${festival.theme} text-white relative overflow-hidden`}>
            <Particles colors={themeColors} />

            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={festival.image}
                    alt={festival.title}
                    fill
                    className="object-cover opacity-20 mix-blend-overlay blur-sm"
                />
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full hover:bg-black/50 transition-colors mb-8 border border-white/10"
                >
                    <ArrowLeft className="w-5 h-5" /> Back to Map
                </Link>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column: Title & Main Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-sm font-bold mb-4 tracking-widest uppercase border border-white/20 shadow-lg">
                            {festival.state}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl leading-tight">{festival.title}</h1>

                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 rotate-1 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src={festival.image}
                                alt={festival.title}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-4 left-6">
                                <p className="text-white/90 font-medium italic">{festival.visuals}</p>
                            </div>
                        </div>

                        <div className="mt-8 glass p-6 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                                <BookOpen className="w-6 h-6 text-yellow-300" /> History & Legend
                            </h3>
                            <p className="text-lg opacity-90 leading-relaxed">{festival.history}</p>
                        </div>
                    </motion.div>

                    {/* Right Column: Description & Traditions */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <p className="text-xl md:text-2xl font-light leading-relaxed drop-shadow-md">
                                {festival.description}
                            </p>
                        </motion.div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold border-b border-white/30 pb-2 mb-4">Key Traditions</h3>
                            {festival.traditions.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (idx * 0.1) }}
                                    className="bg-black/20 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:bg-black/30 transition-colors"
                                >
                                    <h4 className="text-xl font-bold mb-1 flex items-center gap-2 text-yellow-300">
                                        {idx === 0 ? <Flame className="w-5 h-5" /> : idx === 1 ? <Sun className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                                        {item.title}
                                    </h4>
                                    <p className="opacity-90">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
