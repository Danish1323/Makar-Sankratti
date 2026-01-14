import { ArrowDown } from "lucide-react";
import Image from "next/image";
import IndiaMap from "@/components/IndiaMap";
import Particles from "@/components/Particles";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-orange-50">

      {/* Dynamic Background Particles */}
      <Particles />

      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-orange-300/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-indigo-300/10 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 text-center max-w-7xl mx-auto z-10">
        <div className="absolute top-0 left-0 w-full h-[700px] -z-10 opacity-15">
          <Image
            src="/hero_harvest_collage.png"
            alt="Harvest Festival Collage"
            fill
            className="object-cover mask-image-gradient"
            priority
          />
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-gray-900 mb-8 leading-tight drop-shadow-sm tracking-tight">
          Celebrate the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-500 to-amber-500 drop-shadow-lg">
            Spirit of Harvest
          </span>
        </h1>
        <p className="text-xl md:text-3xl text-gray-700 mb-12 max-w-3xl mx-auto font-medium leading-relaxed font-heading">
          Journey through the vibrant traditions of India. <br className="hidden md:block" />
          <span className="text-itm-blue font-bold">Makar Sankranti</span> • <span className="text-red-600 font-bold">Lohri</span> • <span className="text-green-600 font-bold">Pongal</span> • <span className="text-amber-600 font-bold">Bihu</span>
        </p>

        <div className="inline-flex flex-col items-center gap-3 animate-bounce cursor-pointer group">
          <span className="text-sm font-bold text-itm-blue tracking-[0.2em] uppercase group-hover:text-itm-orange transition-colors">Start Exploring</span>
          <div className="p-3 bg-white shadow-lg rounded-full border border-gray-100 group-hover:scale-110 transition-transform">
            <ArrowDown className="w-6 h-6 text-itm-orange" />
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="w-full max-w-6xl mx-auto px-4 pb-20 min-h-[600px] flex items-center justify-center relative">
        <div className="w-full relative">
          <IndiaMap />
        </div>
      </section>
    </div>
  );
}
