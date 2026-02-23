import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
    const navRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const nav = navRef.current;

        const ctx = gsap.context(() => {
            // Pill morphing animation
            const scrollAnim = gsap.to(nav, {
                backgroundColor: 'rgba(5, 5, 5, 0.25)',
                backdropFilter: 'blur(24px)',
                borderColor: 'rgba(255, 255, 255, 0.12)',
                padding: '12px 40px',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                paused: true,
                duration: 0.4,
                ease: 'power2.inOut'
            });

            ScrollTrigger.create({
                start: 'top -20',
                onEnter: () => scrollAnim.play(),
                onLeaveBack: () => scrollAnim.reverse(),
            });
        }, navRef);

        return () => ctx.revert();
    }, []);

    const navLinks = [
        { name: 'Why Us', href: '#features' },
        { name: 'Vetting', href: '#protocol' },
        { name: 'Pricing', href: '#economics' },
        { name: 'Community', href: '#community' },
    ];

    return (
        <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
            <nav
                ref={navRef}
                className="pointer-events-auto relative flex items-center justify-between gap-6 md:gap-12 rounded-[5rem] border border-white/5 bg-white/[0.02] backdrop-blur-md px-10 py-4 text-white transition-all duration-500 w-auto max-w-[98vw] shadow-2xl"
            >
                <div className="font-sans font-bold tracking-tight text-xl z-50 flex-shrink-0">
                    Talent<span className="text-accent underline decoration-accent/30 decoration-2 underline-offset-4">Camp</span>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8 font-mono text-[11px] tracking-[0.2em] uppercase opacity-80">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} className="hover:text-accent transition-colors duration-300 hover:opacity-100">
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-4 z-50">
                    <a href="mailto:team@camplight.net?subject=Expanding%20Our%20Engineering%20Team" className="hidden sm:block magnetic-btn rounded-full bg-accent px-6 py-2.5 font-sans font-semibold text-[13px] text-white shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all duration-500 hover:scale-105 active:scale-95">
                        Expand Your Team
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2 transition-opacity active:scale-90"
                    >
                        <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                        <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>

                {/* Mobile Menu Backdrop */}
                <div
                    className={`fixed inset-0 bg-black/60 backdrop-blur-md transition-all duration-500 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                    onClick={() => setIsMenuOpen(false)}
                ></div>

                {/* Mobile Menu Drawer */}
                <div className={`absolute top-full left-0 right-0 mt-4 p-6 rounded-[2rem] border border-white/10 bg-black/90 backdrop-blur-xl transition-all duration-500 md:hidden overflow-hidden ${isMenuOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-4 opacity-0 invisible'}`}>
                    <ul className="flex flex-col gap-6 font-mono text-sm tracking-widest uppercase items-center">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="p-2 block hover:text-accent transition-colors"
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li className="w-full pt-4 border-t border-white/10">
                            <a href="mailto:team@camplight.net?subject=Expanding%20Our%20Engineering%20Team" className="w-full rounded-full bg-accent py-4 font-sans font-semibold text-white block text-center">
                                Expand Your Team
                            </a>
                        </li>
                    </ul>
                </div>
            </nav>
        </div>
    );
}
