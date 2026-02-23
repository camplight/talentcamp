import React from 'react';

export default function Footer() {
    return (
        <footer className="w-full bg-[#120a1c] border-t border-white/10 rounded-t-[4rem] pt-24 pb-12 px-6 md:px-12 mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">

                {/* Brand & Status */}
                <div className="col-span-1 md:col-span-5 flex flex-col items-start">
                    <div className="font-sans font-bold tracking-tight text-3xl mb-4">
                        Camplight <span className="text-accent">Talent</span>
                    </div>
                    <p className="font-body text-white/50 max-w-sm mb-12">
                        A dedicated service line for companies extending their teams with high-quality technical talent. Predictable, transparent, scalable.
                    </p>

                    {/* Status Indicator */}
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 mt-auto">
                        <div className="relative w-3 h-3">
                            <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-50"></div>
                            <div className="relative bg-green-500 rounded-full w-3 h-3"></div>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-widest text-white/70">System Operational</span>
                    </div>
                </div>

                {/* Links Array 1 */}
                <div className="col-span-1 md:col-span-3 md:col-start-7">
                    <h4 className="font-sans font-bold mb-6 text-white/90">Platform</h4>
                    <ul className="space-y-4 font-body text-sm text-white/60">
                        <li><a href="#" className="hover:text-accent transition-colors">Unlimited Sourcing</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Augmentation Models</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Talent Infrastructure</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Vetting Protocol</a></li>
                    </ul>
                </div>

                {/* Links Array 2 */}
                <div className="col-span-1 md:col-span-3">
                    <h4 className="font-sans font-bold mb-6 text-white/90">Company</h4>
                    <ul className="space-y-4 font-body text-sm text-white/60">
                        <li><a href="#" className="hover:text-accent transition-colors">Camplight Core</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Manifesto</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-widest text-white/30">
                <div>&copy; {new Date().getFullYear()} Camplight Talent. All rights reserved.</div>
                <div>Venture Glass // v2.0-STABLE</div>
            </div>
        </footer>
    );
}
