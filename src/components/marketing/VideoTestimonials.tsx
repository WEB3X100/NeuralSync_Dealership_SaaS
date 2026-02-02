"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PlayCircle } from "lucide-react";
import { motion } from "framer-motion";

// Mocking videos since we don't have files yet.
// In Phase 3.4 these would be imports like:
// import testVideo1 from "../../../videos/test1.mp4";

const TESTIMONIALS = [
    {
        id: 1,
        name: "Mark T.",
        role: "General Manager, City Ford",
        thumbnail: "bg-zinc-800", // Would be an image path
        videoSrc: "https://stream.mux.com/Sc89iWAyNkhJ3P1rQ02nrEdCFTnfT018.m3u8", // Test Mux Stream
        quote: "We recovered $40k in service revenue in month one.",
    },
    {
        id: 2,
        name: "Sarah L.",
        role: "Service Director, Westside Honda",
        thumbnail: "bg-zinc-700",
        videoSrc: "https://stream.mux.com/Sc89iWAyNkhJ3P1rQ02nrEdCFTnfT018.m3u8", // Using same mock stream
        quote: "My BDC agents actually like coming to work now.",
    },
    {
        id: 3,
        name: "James R.",
        role: "VP Ops, Tri-State Auto",
        thumbnail: "bg-zinc-900",
        videoSrc: "https://stream.mux.com/Sc89iWAyNkhJ3P1rQ02nrEdCFTnfT018.m3u8",
        quote: "The ROI calculator wasn't lying. It plays for itself in a week.",
    },
];

export function VideoTestimonials() {
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    // Handle open
    const openVideo = (src: string) => {
        setActiveVideo(src);
        setIsOpen(true);
    };

    // Handle close (Memory Leak Prevention)
    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open) {
            // Small delay to allow fade out before destroying source
            setTimeout(() => setActiveVideo(null), 300);
        }
    };

    return (
        <section className="py-24 bg-zinc-950">
            <div className="container px-4 md:px-8 max-w-screen-xl">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white text-center mb-16">
                    Hear From <span className="text-blue-500">Real Dealers</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((t) => (
                        <motion.div
                            key={t.id}
                            whileHover={{ y: -5 }}
                            className="group relative cursor-pointer"
                            onClick={() => openVideo(t.videoSrc)}
                        >
                            {/* Thumbnail Card */}
                            <div className={`aspect-[9/16] rounded-2xl overflow-hidden relative border border-white/10 ${t.thumbnail} shadow-xl`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />

                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <PlayCircle className="w-16 h-16 text-white/80 group-hover:text-white group-hover:scale-110 transition-all" />
                                </div>

                                {/* Text Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                                    <p className="text-white font-bold text-lg mb-1 leading-tight">"{t.quote}"</p>
                                    <p className="text-zinc-400 text-sm mt-2">{t.name}</p>
                                    <p className="text-blue-500 text-xs uppercase tracking-wider font-bold">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Video Modal */}
                <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                    <DialogContent className="max-w-4xl p-0 bg-black border-zinc-800 overflow-hidden aspect-video">
                        {activeVideo && isOpen && (
                            // Using native video for phase 3 mock. 
                            // In production, replace with <Video src={activeVideo} /> from next-video
                            <video
                                src={activeVideo}
                                className="w-full h-full object-cover"
                                controls
                                autoPlay
                                playsInline
                            />
                        )}
                    </DialogContent>
                </Dialog>

            </div>
        </section>
    );
}
