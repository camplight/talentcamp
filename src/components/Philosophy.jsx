import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal pattern line by line
            gsap.fromTo([text1Ref.current, text2Ref.current],
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    stagger: 0.3,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 70%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );

            // Parallax bg
            gsap.to('.parallax-bg', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="philosophy" className="relative w-full py-40 overflow-hidden bg-background">
            {/* Background Texture missing a proper image but we use a dark abstract one */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2564&auto=format&fit=crop"
                    alt="Parallax Texture"
                    className="parallax-bg h-[130%] w-full object-cover object-center opacity-10"
                />
                <div className="absolute inset-0 bg-background/80 mix-blend-overlay" />
            </div>

            <div className="relative z-10 w-full max-w-5xl px-6 md:px-12 mx-auto flex flex-col justify-center items-center text-center">
                <p ref={text1Ref} className="font-body text-xl md:text-2xl text-white/50 mb-8 max-w-2xl leading-relaxed">
                    Most traditional agencies focus on: <br />short-term volume placements and hidden arbitrage.
                </p>
                <h2 ref={text2Ref} className="font-serif text-5xl md:text-7xl lg:text-8xl italic leading-[1.1]">
                    We focus on: <br />
                    <span className="text-accent not-italic font-sans font-bold tracking-tight block mt-4">sustainable team extensions</span>
                    driven by transparent economics and deep technical vetting.
                </h2>
            </div>
        </section>
    );
}
