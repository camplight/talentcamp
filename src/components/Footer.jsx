import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-[#120a1c] border-t border-white/10 rounded-t-[4rem] pt-24 pb-12 px-6 md:px-12 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">

                {/* Brand & Status */}
                <div className="col-span-1 md:col-span-5 flex flex-col items-start">
                    <div className="font-sans font-bold tracking-tight text-3xl mb-4">
                        Talent<span className="text-accent">Camp</span>
                    </div>
                    <p className="font-body text-white/50 max-w-sm mb-12">
                        A dedicated service line for companies extending their teams with high-quality technical talent. Predictable, transparent, scalable.
                    </p>

                </div>

                {/* Nav Links */}
                <div className="col-span-1 md:col-span-7 md:col-start-6 flex items-center md:justify-end">
                    <ul className="flex flex-wrap gap-x-8 gap-y-4 font-mono text-[11px] tracking-[0.2em] uppercase text-white/50">
                        <li><a href="#features" className="hover:text-accent transition-colors">Why Us</a></li>
                        <li><a href="#protocol" className="hover:text-accent transition-colors">Vetting</a></li>
                        <li><a href="#economics" className="hover:text-accent transition-colors">Pricing</a></li>
                        <li><a href="#community" className="hover:text-accent transition-colors">Community</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-white/30">
                <div>&copy; {new Date().getFullYear()} TalentCamp by Camplight. All rights reserved.</div>
                <div>Camplight Group // TalentCamp</div>
            </div>
        </footer>
    );
}
