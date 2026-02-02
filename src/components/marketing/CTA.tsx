"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

// Dynamically import PopupModal with no SSR to prevent "document is not defined" error during build
const PopupModal = dynamic(
    () => import("react-calendly").then((mod) => mod.PopupModal),
    { ssr: false }
);

export function CTA() {
    const [isOpen, setIsOpen] = useState(false);
    const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

    useEffect(() => {
        // Wait for mount to set root element for modal accessibility
        if (typeof window !== "undefined") {
            const root = document.getElementById("root");
            if (root) setRootElement(root);
        }
    }, []);

    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background Sparkles */}
            <div className="absolute inset-0 bg-blue-600/5 z-0" />

            <div className="container px-4 relative z-10 text-center space-y-8">
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-white max-w-4xl mx-auto leading-tight">
                    Ready to stop losing <br />
                    <span className="text-blue-500">Service Revenue?</span>
                </h2>

                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Join 200+ dealerships using AI to book appointments instantly.
                </p>

                <Button
                    size="lg"
                    onClick={() => setIsOpen(true)}
                    className="h-14 px-10 text-lg font-bold bg-white text-black hover:bg-zinc-200 transition-transform hover:scale-105"
                >
                    Book Your Demo Now
                </Button>

                <p className="text-sm text-zinc-500">
                    Full onboarding in less than 7 days.
                </p>
            </div>

            {/* Calendly Modal - Only renders when rootElement is available (Client Side) */}
            {rootElement && (
                <PopupModal
                    url="https://calendly.com/your-dealership-saas-demo"
                    onModalClose={() => setIsOpen(false)}
                    open={isOpen}
                    rootElement={rootElement}
                />
            )}
        </section>
    );
}
