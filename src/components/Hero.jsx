import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
    const containerRef = useRef(null);
    const textRefs = useRef([]);
    const ctaRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade-up
            gsap.fromTo(textRefs.current,
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out', delay: 0.2 }
            );

            gsap.fromTo(ctaRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6 }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const bgImageUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop";

    return (
        <section
            ref={containerRef}
            className="relative flex h-[100dvh] w-full flex-col justify-end overflow-hidden pb-24 pt-32"
        >
            {/* Background Image & Gradient */}
            <div className="absolute inset-0 z-0">
                <img
                    src={bgImageUrl}
                    alt="Abstract 3D forms"
                    className="h-full w-full object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-primary/40 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl px-6 md:px-12 mx-auto">
                <div className="flex max-w-3xl flex-col items-start text-white">
                    <p
                        ref={el => textRefs.current[0] = el}
                        className="mb-4 font-mono text-sm tracking-widest uppercase text-accent/90"
                    >
                        Camplight Talent Service Line
                    </p>
                    <h1
                        ref={el => textRefs.current[1] = el}
                        className="font-sans text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl"
                    >
                        Talent is the
                    </h1>
                    <h2
                        ref={el => textRefs.current[2] = el}
                        className="font-serif text-7xl italic text-accent md:text-8xl lg:text-[140px] leading-[0.9] pb-4"
                    >
                        Advantage.
                    </h2>
                    <p
                        ref={el => textRefs.current[3] = el}
                        className="mt-6 max-w-xl font-body text-lg leading-relaxed text-white/80 md:text-xl"
                    >
                        Extend your engineering team with high-quality technical talent. Transparent economics, rigorous vetting, and seamless integration.
                    </p>

                    <div ref={ctaRef} className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                        <a href="mailto:team@camplight.net?subject=Expanding%20Our%20Engineering%20Team" className="magnetic-btn rounded-[2rem] bg-white px-8 py-4 font-sans text-lg font-bold text-background shadow-xl hover:shadow-white/20">
                            <span className="relative z-10">Expand Your Team</span>
                            <span className="hover-bg bg-accent/10"></span>
                        </a>
                        <a href="#philosophy" className="hover-lift font-mono text-sm tracking-widest uppercase opacity-70 hover:opacity-100 transition-opacity flex items-center gap-2">
                            Discover How <span className="text-xl">↓</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
