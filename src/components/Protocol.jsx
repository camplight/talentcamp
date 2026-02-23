import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        title: "Cultural Interview",
        desc: "A 45–60 minute conversation that goes well beyond the résumé. We probe mindset, communication style, and how a candidate navigates ambiguity and team dynamics — the things that determine long-term fit over raw capability.",
        svg: (
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                {/* Left figure head */}
                <circle cx="30" cy="34" r="13" className="stroke-white/30 stroke-[1.5]" />
                {/* Right figure head */}
                <circle cx="70" cy="34" r="13" className="stroke-white/30 stroke-[1.5]" />
                {/* Inner highlights */}
                <circle cx="30" cy="34" r="5" fill="rgba(255,106,77,0.5)" />
                <circle cx="70" cy="34" r="5" fill="rgba(255,255,255,0.25)" />
                {/* Connection arc */}
                <path d="M43 34 Q50 20 57 34" className="stroke-accent stroke-[2]" strokeLinecap="round" />
                {/* Left speech bubble */}
                <rect x="13" y="53" width="26" height="16" rx="4" className="stroke-white/30 stroke-[1.5]" />
                <line x1="18" y1="59" x2="34" y2="59" className="stroke-white/30 stroke-1" />
                <line x1="18" y1="64" x2="28" y2="64" className="stroke-white/30 stroke-1" />
                {/* Right speech bubble */}
                <rect x="61" y="53" width="26" height="16" rx="4" className="stroke-accent/60 stroke-[1.5]" />
                <line x1="66" y1="59" x2="82" y2="59" className="stroke-accent/60 stroke-1" />
                <line x1="66" y1="64" x2="76" y2="64" className="stroke-accent/60 stroke-1" />
                {/* Orbital ring */}
                <ellipse cx="50" cy="38" rx="30" ry="22" className="stroke-white/10 stroke-1 rotating-geom" strokeDasharray="5 8" />
            </svg>
        )
    },
    {
        title: "Technical Assessment",
        desc: "A role-specific challenge — take-home task or live pair-coding — built around the actual stack and problems they'll face. We evaluate code quality, engineering judgment, and depth of thinking, not trivia.",
        svg: (
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                {/* Terminal frame */}
                <rect x="8" y="12" width="84" height="70" rx="7" className="stroke-white/20 stroke-[1.5]" />
                {/* Top bar divider */}
                <line x1="8" y1="26" x2="92" y2="26" className="stroke-white/15 stroke-1" />
                {/* Traffic lights */}
                <circle cx="20" cy="19" r="3" fill="#FF6A4D" opacity="0.7" />
                <circle cx="30" cy="19" r="3" fill="rgba(255,255,255,0.2)" />
                <circle cx="40" cy="19" r="3" fill="rgba(255,255,255,0.2)" />
                {/* Code lines */}
                <line x1="16" y1="37" x2="62" y2="37" className="stroke-white/35 stroke-[1.5]" strokeLinecap="round" />
                <line x1="16" y1="47" x2="48" y2="47" className="stroke-white/35 stroke-[1.5]" strokeLinecap="round" />
                <line x1="16" y1="57" x2="70" y2="57" className="stroke-white/35 stroke-[1.5]" strokeLinecap="round" />
                <line x1="16" y1="67" x2="40" y2="67" className="stroke-white/35 stroke-[1.5]" strokeLinecap="round" />
                {/* Scanning laser */}
                <line x1="16" y1="37" x2="84" y2="37" className="stroke-accent stroke-[2] laser-line" strokeLinecap="round" />
                {/* Checkmark */}
                <path d="M72 53 L77 60 L87 47" className="stroke-accent stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    },
    {
        title: "Expert Validation",
        desc: "A final review by a senior Camplight engineer with real production experience. They verify technical depth, product thinking, and genuine readiness to contribute from day one — not just the ability to pass a structured interview.",
        svg: (
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                {/* Outer shield */}
                <path d="M50 8 L82 22 L82 54 Q82 76 50 92 Q18 76 18 54 L18 22 Z" className="stroke-white/15 stroke-[1.5]" />
                {/* Inner shield */}
                <path d="M50 18 L72 28 L72 52 Q72 68 50 80 Q28 68 28 52 L28 28 Z" className="stroke-white/10 stroke-1" />
                {/* EKG pulse */}
                <path d="M26 50 L36 50 L40 34 L47 66 L54 50 L74 50" className="ekg-path stroke-accent stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round" />
                {/* Dashed orbit */}
                <circle cx="50" cy="50" r="30" strokeDasharray="3 7" className="stroke-white/10 stroke-1" />
            </svg>
        )
    },
    {
        title: "Production Ready",
        desc: "Engineers who clear all three stages are placed directly into client teams or curated into our Finalist shortlist. Every placement is backed by our 90-day guarantee: if it doesn't work out, we deliver 3–5 vetted replacements at no additional cost.",
        guarantee: true,
        svg: (
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                {/* Outer dashed ring */}
                <circle cx="50" cy="50" r="38" strokeDasharray="5 7" className="stroke-white/10 stroke-1" />
                {/* Middle ring */}
                <circle cx="50" cy="50" r="26" className="stroke-white/20 stroke-1" />
                {/* Inner target ring */}
                <circle cx="50" cy="50" r="14" className="stroke-accent/70 stroke-[2]" />
                {/* Center dot */}
                <circle cx="50" cy="50" r="5" fill="#FF6A4D" />
                {/* Pulse rings */}
                <circle cx="50" cy="50" r="14" className="stroke-accent/40 stroke-1 pulse-ring-1" />
                <circle cx="50" cy="50" r="14" className="stroke-accent/25 stroke-1 pulse-ring-2" />
                {/* Arrow */}
                <line x1="12" y1="16" x2="43" y2="44" className="stroke-white/50 stroke-[1.5]" strokeLinecap="round" />
                <polygon points="12,16 21,19 17,28" fill="rgba(255,255,255,0.4)" />
                {/* Guarantee badge */}
                <circle cx="76" cy="70" r="14" fill="#1E1230" className="stroke-accent stroke-[1.5]" />
                <path d="M70 70 L74 75 L83 62" className="stroke-accent stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    }
];

export default function Protocol() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.protocol-card');

            const SOLID = 'rgba(75, 29, 143, 0.95)';  // primary purple — clearly visible
            const GLASS = 'rgba(75, 29, 143, 0.06)';  // nearly transparent tint

            // Set all initial states via GSAP so React doesn't fight it
            cards.forEach((card, i) => {
                gsap.set(card, { backgroundColor: i === 0 ? SOLID : GLASS });
            });

            const tl = gsap.timeline();
            for (let i = 0; i < cards.length - 1; i++) {
                // Exit current card
                tl.to(cards[i], { scale: 0.9, y: -20, opacity: 0.5, filter: 'blur(10px)', backgroundColor: GLASS }, i)
                  // Enter next card
                  .to(cards[i + 1], { y: 0, backgroundColor: SOLID }, i);
            }

            ScrollTrigger.create({
                trigger: containerRef.current,
                start: 'top top',
                end: `+=${cards.length * 100}%`,
                pin: true,
                scrub: true,
                animation: tl
            });

            // Ambient SVG animations
            gsap.to('.rotating-geom', { rotation: 360, duration: 20, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
            gsap.to('.laser-line', { y: 30, duration: 2, repeat: -1, yoyo: true, ease: 'power1.inOut' });
            gsap.fromTo('.ekg-path',
                { strokeDasharray: 220, strokeDashoffset: 220 },
                { strokeDashoffset: 0, duration: 2, repeat: -1, ease: 'power2.inOut' }
            );
            gsap.fromTo('.pulse-ring-1',
                { scale: 1, opacity: 0.5, transformOrigin: '50% 50%' },
                { scale: 3, opacity: 0, duration: 2, repeat: -1, ease: 'power1.out' }
            );
            gsap.fromTo('.pulse-ring-2',
                { scale: 1, opacity: 0.35, transformOrigin: '50% 50%' },
                { scale: 3, opacity: 0, duration: 2, repeat: -1, ease: 'power1.out', delay: 0.9 }
            );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="protocol" className="relative h-screen w-full bg-background overflow-hidden flex items-start justify-center pt-[220px] pb-10 md:pt-0 md:pb-0 md:items-center">

            {/* Section header */}
            <div className="absolute top-20 md:top-16 left-0 right-0 text-center z-20 px-6 pointer-events-none">
                <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">The Camplight Standard</p>
                <h2 className="font-sans text-4xl md:text-5xl font-bold tracking-tight text-white">Vetting Protocol</h2>
                <p className="font-body text-sm text-white/55 mt-3 max-w-md mx-auto leading-relaxed">
                    Designed and run by senior engineers from the Camplight core team — not recruiters.
                </p>
            </div>

            {/* Cards container */}
            <div className="relative w-full max-w-4xl h-[calc(100vh-260px)] md:h-[58vh] mx-auto px-6">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        className={`protocol-card absolute inset-0 flex flex-col md:flex-row items-center gap-5 md:gap-12 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-6 md:p-12 shadow-2xl origin-top overflow-hidden
                            ${index > 0 ? 'translate-y-[100vh]' : ''}`}
                        style={{ zIndex: index + 1 }}
                    >
                        {/* SVG Visual */}
                        <div className="flex relative w-full md:w-1/2 aspect-square max-w-[96px] md:max-w-[260px] items-center justify-center z-10 mx-auto md:mx-0 flex-shrink-0">
                            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-50" />
                            {step.svg}
                        </div>

                        {/* Text Content */}
                        <div className="relative w-full md:w-1/2 flex flex-col z-10">
                            <span className="font-mono text-xs uppercase tracking-widest text-accent mb-4">Step 0{index + 1}</span>
                            <h3 className="font-sans text-3xl md:text-4xl font-bold mb-5 text-white leading-tight">{step.title}</h3>
                            <p className="font-body text-sm md:text-lg text-white/70 leading-relaxed">{step.desc}</p>
                            {step.guarantee && (
                                <div className="mt-6 flex items-center gap-4 bg-accent/10 border border-accent/30 rounded-2xl px-5 py-4">
                                    <span className="font-mono text-accent text-3xl font-bold leading-none">90</span>
                                    <div>
                                        <p className="font-mono text-xs text-accent uppercase tracking-widest">Day Guarantee</p>
                                        <p className="font-body text-xs text-white/50 mt-1">3–5 vetted replacements · No additional cost</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
