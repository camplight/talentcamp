import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import bdaLogo from '../assets/images/bda.png';
import techlightLogo from '../assets/images/techlight.png';
import patioLogo from '../assets/images/patio.png';

gsap.registerPlugin(ScrollTrigger);

const COMMUNITIES = [
    {
        logo: bdaLogo,
        name: 'Bulgarian Digital Alliance',
        description: 'A collective of specialised Bulgarian tech companies forming a unified talent pool. Through shared standards and collaboration, the alliance unlocks scalable access to senior engineers and niche expertise — creating a network effect that accelerates complex digital projects beyond the limits of a single vendor.',
    },
    {
        logo: techlightLogo,
        name: 'Techlight',
        description: 'An invite-only engineering community connecting high-performing developers around real-world problem solving. By fostering peer exchange and deep technical collaboration, Techlight transforms individual expertise into a continuously compounding talent network.',
    },
    {
        logo: patioLogo,
        name: 'Patio',
        description: 'A global cooperative network of tech organisations operating as one extended talent ecosystem. Patio enables distributed, cross-border teams to form dynamically — leveraging shared knowledge, trust, and collaboration to scale capability on demand.',
    },
];

export default function Community() {
    const sectionRef = useRef(null);
    const headerRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );

            gsap.fromTo(
                cardsRef.current,
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardsRef.current[0],
                        start: 'top 82%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="community" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
            <div ref={headerRef} className="text-center mb-16">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent/80 mb-6 border border-accent/20 rounded-full px-4 py-1.5">
                    Co-founded by Camplight
                </div>
                <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                    Community-Led Growth
                </h2>
                <p className="font-body text-white/60 max-w-2xl mx-auto">
                    Our talent network isn't rented — it's built. We co-founded three of the communities
                    we recruit from, giving us structural, trust-first access that no traditional agency
                    can replicate.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMMUNITIES.map((community, i) => (
                    <div
                        key={community.name}
                        ref={el => { cardsRef.current[i] = el; }}
                        className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 flex flex-col hover:bg-white/5 hover:border-white/20 transition-colors"
                    >
                        <div className="mb-6 h-10 flex items-center">
                            <img
                                src={community.logo}
                                alt={community.name}
                                className="h-full w-auto max-w-[180px] object-contain object-left"
                            />
                        </div>
                        <div className="border-t border-white/10 pt-6 flex-1">
                            <p className="font-body text-sm text-white/60 leading-relaxed">
                                {community.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-center font-mono text-xs text-white/30 mt-10 tracking-wide">
                + a growing ecosystem of partner tech communities and networks across Europe and beyond
            </p>
        </section>
    );
}
