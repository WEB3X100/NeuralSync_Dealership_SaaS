import { BadgeCheck, XCircle } from "lucide-react";

export function Features() {
    return (
        <section id="features" className="py-24 bg-zinc-950">
            <div className="container px-4 md:px-8 max-w-screen-xl">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">
                        Stop Playing Phone Tag
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Your BDC is burning cash manually dialing leads. Switch to the automated engine that works while you sleep.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">

                    {/* THE OLD WAY (Pain) */}
                    <div className="rounded-2xl border border-red-900/20 bg-red-950/5 p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-red-500/10 text-red-500 px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-bl-xl border-l border-b border-red-500/10">
                            The Old Way
                        </div>

                        <h3 className="text-2xl font-bold text-red-200 mb-6 flex items-center gap-2">
                            <XCircle className="h-6 w-6" /> Manual BDC
                        </h3>

                        <ul className="space-y-4">
                            {[
                                "6-hour response time average",
                                "Agents forget to follow up",
                                "Voicemail black hole",
                                "Expensive headcount turnover",
                                "Inconsistent messaging"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-zinc-400">
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-500/50 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* THE NEW WAY (Salvation) */}
                    <div className="rounded-2xl border border-blue-500/30 bg-blue-950/10 p-8 relative overflow-hidden shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]">
                        <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-bl-xl shadow-lg">
                            The New Way
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <BadgeCheck className="h-6 w-6 text-blue-500" /> AI Automation
                        </h3>

                        <ul className="space-y-4">
                            {[
                                "Instant < 1 min response time",
                                "Infinite follow-up sequences",
                                "Books directly to calendar",
                                "0 sick days, 24/7 availability",
                                "Perfect script adherence"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-zinc-100 font-medium">
                                    <BadgeCheck className="h-5 w-5 text-blue-500 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        {/* Decorative Elements */}
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/20 blur-[80px] rounded-full pointer-events-none" />
                    </div>

                </div>
            </div>
        </section>
    );
}
