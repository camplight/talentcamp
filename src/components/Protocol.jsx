import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        title: "Cultural Interview",
        desc: "A 45–60 minute deep-dive into mindset, experience, and team fit to assess how engineers think, communicate, and collaborate.",
        svg: (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-accent stroke-[2] opacity-80 rotating-geom">
                <circle cx="50" cy="50" r="30" strokeDasharray="10 5" />
                <circle cx="50" cy="50" r="40" strokeDasharray="5 15" strokeWidth="1" />
                <rect x="35" y="35" width="30" height="30" className="origin-center rotate-45" />
            </svg>
        )
    },
    {
        title: "Technical Assessment",
        desc: "A real-world technical validation through a tailored take-home task or live pair-coding session, based on the role and tech stack.",
        svg: (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-white/40 stroke-1 overflow-visible">
                <g className="grid-dots">
                    {[...Array(10)].map((_, i) =>
                        [...Array(10)].map((_, j) => (
                            <circle key={`${i}-${j}`} cx={i * 10 + 5} cy={j * 10 + 5} r="1" fill="currentColor" stroke="none" />
                        ))
                    )}
                </g>
                <line x1="0" y1="0" x2="100" y2="0" className="stroke-accent stroke-[2] laser-line" />
            </svg>
        )
    },
    {
        title: "Expert Validation",
        desc: "Final review by senior experts who validate technical quality and readiness for real production environments.",
        svg: (
            <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-primary stroke-[3]">
                <path d="M0,50 L20,50 L30,20 L40,80 L50,50 L100,50" className="ekg-path" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    }
];

export default function Protocol() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Pinned stacking cards
            const cards = gsap.utils.toArray('.protocol-card');

            ScrollTrigger.create({
                trigger: containerRef.current,
                start: 'top top',
                end: `+=${cards.length * 100}%`,
                pin: true,
                scrub: true,
                animation: gsap.timeline()
                    .to(cards[0], { scale: 0.9, y: -20, opacity: 0.5, filter: 'blur(10px)' }, 0)
                    .to(cards[1], { y: 0 }, 0)
                    .to(cards[1], { scale: 0.9, y: -20, opacity: 0.5, filter: 'blur(10px)' }, 1)
                    .to(cards[2], { y: 0 }, 1)
            });

            // Ambient SVGs Internal animations
            gsap.to('.rotating-geom', { rotation: 360, duration: 20, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
            gsap.to('.laser-line', { y: 100, duration: 2, repeat: -1, yoyo: true, ease: 'power1.inOut' });
            gsap.fromTo('.ekg-path',
                { strokeDasharray: 200, strokeDashoffset: 200 },
                { strokeDashoffset: 0, duration: 2, repeat: -1, ease: 'power2.inOut' }
            );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="protocol" className="relative h-screen w-full bg-background overflow-hidden flex items-center justify-center">
            <div className="absolute top-12 left-0 right-0 text-center z-0">
                <h2 className="font-sans text-4xl font-bold tracking-tight opacity-50">Vetting Protocol</h2>
            </div>

            <div className="relative w-full max-w-4xl h-[60vh] mx-auto px-6">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className={`protocol-card absolute inset-0 flex flex-col md:flex-row items-center gap-12 bg-background-light/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 shadow-2xl origin-top
            ${index > 0 ? 'translate-y-[100vh]' : ''}`}
                        style={{ zIndex: steps.length - index }}
                    >
                        {/* SVG Visual */}
                        <div className="w-full md:w-1/2 aspect-square max-w-[300px] flex items-center justify-center relative">
                            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-50" />
                            {step.svg}
                        </div>

                        {/* Content */}
                        <div className="w-full md:w-1/2 flex flex-col">
                            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-4">Step 0{index + 1}</span>
                            <h3 className="font-sans text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">{step.title}</h3>
                            <p className="font-body text-lg text-white/70 leading-relaxed">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
