"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowRight, PlayCircle } from "lucide-react";

// Schema for simple email capture
const formSchema = z.object({
    email: z.string().email("Please enter a valid work email."),
});

type FormValues = z.infer<typeof formSchema>;

export function Hero() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormValues) => {
        // Placeholder log - will wire to API in Phase 2
        console.log("Captured:", data);
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate async
        alert("Thanks for your interest! (Demo Mode)");
    };

    return (
        <section className="relative overflow-hidden pt-20 md:pt-32 pb-24 md:pb-40">
            {/* Background Gradient/Image Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black z-0" />
            <div className="absolute inset-0 bg-[url('/bg-grid.svg')] opacity-10 z-0 bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container relative z-10 px-4 md:px-8 max-w-screen-xl flex flex-col items-center text-center">

                {/* Badge */}
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8 backdrop-blur-sm">
                    <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                    Now Integrates with CDK & Reynolds
                </div>

                {/* H1 */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-white mb-6">
                    Automate Your <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500">
                        Service Lane
                    </span>
                </h1>

                {/* Subtext */}
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
                    Stop losing money to phone tag. Our AI agents handle service bookings,
                    status updates, and parts inquiries 24/7.
                </p>

                {/* CTA Form */}
                <div className="w-full max-w-md flex flex-col items-center gap-4">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex w-full flex-col gap-2 sm:flex-row"
                    >
                        <div className="relative flex-1">
                            <Input
                                {...register("email")}
                                placeholder="Enter work email..."
                                className="h-12 bg-zinc-900/50 border-zinc-800 text-white placeholder:text-zinc-500 focus-visible:ring-primary"
                            />
                            {errors.email && (
                                <span className="absolute -bottom-6 left-0 text-xs text-red-500">
                                    {errors.email.message}
                                </span>
                            )}
                        </div>
                        <Button
                            type="submit"
                            size="lg"
                            disabled={isSubmitting}
                            className="h-12 px-8 font-semibold bg-primary hover:bg-primary/90 transition-all font-heading"
                        >
                            Get Demo <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>
                    <p className="text-xs text-muted-foreground mt-2">
                        No credit card required. Setup in 15 minutes.
                    </p>
                </div>

                {/* Video Placeholder (Static Image for now) */}
                <div className="mt-16 sm:mt-24 relative w-full max-w-5xl aspect-video rounded-xl border border-zinc-800 bg-zinc-900/50 shadow-2xl overflow-hidden group">
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                        <Button variant="outline" size="icon" className="h-20 w-20 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border-white/10 transition-transform group-hover:scale-110">
                            <PlayCircle className="h-10 w-10 text-white fill-white/20" />
                        </Button>
                    </div>
                    {/* Overlay Text */}
                    <div className="absolute bottom-4 left-4 z-10 bg-black/60 px-3 py-1 rounded text-xs font-mono text-zinc-400">
                        WAITING FOR MUX ASSET IN PHASE 3
                    </div>
                    {/* Placeholder Grid */}
                    <div className="w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
                </div>

            </div>
        </section>
    );
}
