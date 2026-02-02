"use client";

import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { DollarSign, Users, Target } from "lucide-react";

export function RoiCalculator() {
    const [leads, setLeads] = useState([400]);
    const [closeRate, setCloseRate] = useState([12]);
    const [profitPerCar, setProfitPerCar] = useState([2500]);

    // Calculation Logic
    const results = useMemo(() => {
        const monthlyLeads = leads[0];
        const currentRate = closeRate[0] / 100;
        const profit = profitPerCar[0];

        // Assumption: AI increases conversion by +15% (e.g., 12% -> 13.8%) due to instant response
        // Or simpler: We save specifically the "Lost" leads.
        // Let's use a "Missed Opportunity" model.
        // 25% of leads are lost to "Phone Tag" (conservative industry stat).

        const missedLeads = Math.round(monthlyLeads * 0.25);
        const recoveredSales = Math.round(missedLeads * currentRate);
        const recoveredRevenue = recoveredSales * profit;

        return {
            missedLeads,
            recoveredSales,
            recoveredRevenue,
        };
    }, [leads, closeRate, profitPerCar]);

    return (
        <section id="results" className="py-24 bg-zinc-950 border-t border-white/5">
            <div className="container px-4 md:px-8 max-w-screen-xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Controls Side */}
                    <div className="space-y-10">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
                            See How Much Revenue <br />
                            <span className="text-red-500">You're Burning</span>
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Dealerships lose ~25% of leads simply because agents can't dial fast enough.
                            Plug in your numbers to see what instant AI response works for you.
                        </p>

                        <div className="space-y-8 p-6 rounded-2xl border border-white/10 bg-white/5">

                            {/* Slider 1: Monthly Leads */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-white font-medium">
                                    <span className="flex items-center gap-2"><Users className="h-4 w-4 text-blue-500" /> Monthly Internet Leads</span>
                                    <span className="text-xl font-bold bg-zinc-800 px-3 py-1 rounded-md">{leads[0]}</span>
                                </div>
                                <Slider
                                    value={leads}
                                    onValueChange={setLeads}
                                    max={2000}
                                    step={50}
                                    className="py-2"
                                />
                            </div>

                            {/* Slider 2: Close Rate */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-white font-medium">
                                    <span className="flex items-center gap-2"><Target className="h-4 w-4 text-green-500" /> Current Close Rate</span>
                                    <span className="text-xl font-bold bg-zinc-800 px-3 py-1 rounded-md">{closeRate[0]}%</span>
                                </div>
                                <Slider
                                    value={closeRate}
                                    onValueChange={setCloseRate}
                                    max={40}
                                    step={0.5}
                                    className="py-2"
                                />
                            </div>

                            {/* Slider 3: Profit Per Car */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-white font-medium">
                                    <span className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-yellow-500" /> Avg. Front-End Profit</span>
                                    <span className="text-xl font-bold bg-zinc-800 px-3 py-1 rounded-md">${profitPerCar[0]}</span>
                                </div>
                                <Slider
                                    value={profitPerCar}
                                    onValueChange={setProfitPerCar}
                                    max={5000}
                                    step={100}
                                    className="py-2"
                                />
                            </div>

                        </div>
                    </div>

                    {/* Results Side */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />

                        <div className="relative rounded-3xl border border-white/10 bg-zinc-900/90 backdrop-blur-xl p-8 md:p-12 text-center space-y-8 shadow-2xl">

                            <div className="space-y-2">
                                <p className="text-zinc-400 font-medium uppercase tracking-wider text-sm">Monthly Missed Opportunities</p>
                                <p className="text-4xl font-bold text-white">{results.missedLeads} Leads</p>
                            </div>

                            <div className="h-px bg-white/10 w-full" />

                            <div className="space-y-2">
                                <p className="text-zinc-400 font-medium uppercase tracking-wider text-sm">Recoverable Sales</p>
                                <div className="flex items-center justify-center gap-3">
                                    <p className="text-5xl font-black text-white">{results.recoveredSales}</p>
                                    <span className="text-sm bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20">+ Units</span>
                                </div>
                            </div>

                            <div className="h-px bg-white/10 w-full" />

                            <div className="space-y-2">
                                <p className="text-zinc-400 font-medium uppercase tracking-wider text-sm">Potential Recovered Revenue</p>
                                <p className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-green-400 to-emerald-600 tracking-tight">
                                    ${results.recoveredRevenue.toLocaleString()}
                                </p>
                                <p className="text-xs text-zinc-500 pt-2">*Based on typical 25% Phone Tag loss rates</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
