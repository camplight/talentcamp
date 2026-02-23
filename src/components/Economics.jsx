import React from 'react';

export default function Economics() {
    return (
        <section id="economics" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
            <div className="text-center mb-16">
                <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">Transparent Economics</h2>
                <p className="font-body text-white/60 max-w-2xl mx-auto">
                    Clear, predictable models tailored to your operational constraints and risk profile. No hidden arbitrage.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

                {/* Tier 1 */}
                <div className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:bg-white/5 transition-colors">
                    <h3 className="font-mono text-sm uppercase tracking-wider text-white/50 mb-2">Hire Only</h3>
                    <div className="font-sans text-3xl font-bold mb-4">Direct Hire</div>
                    <div className="text-4xl font-sans font-bold text-white mb-2">20% <span className="text-lg text-white/50 font-medium">annual</span></div>
                    <p className="font-body text-sm text-white/60 mb-8 border-b border-white/10 pb-6">For teams wanting to hire directly with fully guaranteed risk mitigation.</p>

                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-start gap-3 text-sm text-white/80">
                            <span className="text-accent mt-0.5">✦</span> Contract: Direct employment
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white/80">
                            <span className="text-accent mt-0.5">✦</span> 3–5 replacement profiles
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white/80">
                            <span className="text-accent mt-0.5">✦</span> Risk-free initial period (3 months)
                        </li>
                    </ul>
                    <button className="w-full border border-white/20 rounded-xl py-3 text-sm font-bold hover:bg-white inset hover:text-background transition-colors">Inquire</button>
                </div>

                {/* Tier 2 (Highlighted) */}
                <div className="bg-primary/20 border-2 border-primary-gradient rounded-[2.5rem] p-10 flex flex-col h-[105%] shadow-2xl shadow-primary/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-accent text-background text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-bl-xl origin-top-right">Camplighter</div>

                    <h3 className="font-mono text-sm uppercase tracking-wider text-accent mb-2">All-in B2B</h3>
                    <div className="font-sans text-4xl font-bold mb-4">Augmentation</div>
                    <div className="text-4xl font-sans font-bold text-white mb-2">Flat Rate</div>
                    <p className="font-body text-sm text-white/80 mb-8 border-b border-white/20 pb-6">Zero-overhead hiring. We handle the infrastructure, you handle the roadmap.</p>

                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-start gap-3 text-sm text-white">
                            <span className="text-accent mt-0.5 drop-shadow-[0_0_8px_rgba(255,106,77,0.8)]">✦</span> Contract: B2B with Camplight
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white">
                            <span className="text-accent mt-0.5 drop-shadow-[0_0_8px_rgba(255,106,77,0.8)]">✦</span> 3–5 replacement profiles anytime
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white">
                            <span className="text-accent mt-0.5 drop-shadow-[0_0_8px_rgba(255,106,77,0.8)]">✦</span> Full infrastructure (Payroll, HR, hardware)
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white">
                            <span className="text-accent mt-0.5 drop-shadow-[0_0_8px_rgba(255,106,77,0.8)]">✦</span> Transparent ~20% operational margin
                        </li>
                    </ul>
                    <button className="magnetic-btn w-full bg-white text-background rounded-xl py-4 text-sm font-bold shadow-lg">
                        <span className="relative z-10">Select B2B Model</span>
                        <span className="hover-bg bg-accent/20"></span>
                    </button>
                </div>

                {/* Tier 3 */}
                <div className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 flex flex-col h-full hover:bg-white/5 transition-colors">
                    <h3 className="font-mono text-sm uppercase tracking-wider text-white/50 mb-2">Direct Hire</h3>
                    <div className="font-sans text-3xl font-bold mb-4">No Replacement</div>
                    <div className="text-4xl font-sans font-bold text-white mb-2">9% <span className="text-lg text-white/50 font-medium">annual</span></div>
                    <p className="font-body text-sm text-white/60 mb-8 border-b border-white/10 pb-6">Our lowest fee option for confident teams needing pure sourcing utility.</p>

                    <ul className="space-y-4 mb-8 flex-1">
                        <li className="flex items-start gap-3 text-sm text-white/80">
                            <span className="text-accent mt-0.5">✦</span> Contract: Direct employment
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white/80 whitespace-nowrap">
                            <span className="text-accent mt-0.5">✦</span> Vetted & validated talent only
                        </li>
                        <li className="flex items-start gap-3 text-sm text-white/80">
                            <span className="text-accent mt-0.5">✦</span> Lowest fee, zero active guarantee
                        </li>
                    </ul>
                    <button className="w-full border border-white/20 rounded-xl py-3 text-sm font-bold hover:bg-white inset hover:text-background transition-colors">Inquire</button>
                </div>

            </div>
        </section>
    );
}
