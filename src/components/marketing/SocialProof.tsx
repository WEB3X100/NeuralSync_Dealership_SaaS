import Image from "next/image";
import { SOCIAL_PROOF_LOGOS } from "@/lib/constants";

export function SocialProof() {
    return (
        <section className="border-y border-white/5 bg-black/40 py-10">
            <div className="container px-4 md:px-8">
                <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
                    Trusted by Top Automotive Groups
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100 duration-500">
                    {SOCIAL_PROOF_LOGOS.map((logo) => (
                        <div key={logo.name} className="flex items-center justify-center p-2">
                            {/* 
                 NOTE: Using text placeholder until SVGs are added to /public/images 
                 in Phase 3.1. This prevents deployment build falures now.
                */}
                            <span className="text-2xl font-black text-zinc-600 select-none">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                    {/* Mock additional logos */}
                    <span className="text-2xl font-black text-zinc-600 select-none">CARMAX</span>
                    <span className="text-2xl font-black text-zinc-600 select-none">DRIVEWAY</span>
                </div>
            </div>
        </section>
    );
}
