import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Inline graphics ────────────────────────────────────────────────────────

function AvatarCluster() {
    const colors = ['#4B1D8F', '#6A2DBE', '#FF6A4D', '#4B1D8F', '#7B35C8', '#3D1678'];
    return (
        <div className="flex -space-x-2 mb-4">
            {colors.map((color, i) => (
                <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-[#241540] flex items-center justify-center"
                    style={{ backgroundColor: color, zIndex: colors.length - i }}
                >
                    <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4 opacity-60">
                        <circle cx="10" cy="7" r="3.5" />
                        <path d="M3 17c0-3.9 3.1-7 7-7s7 3.1 7 7" />
                    </svg>
                </div>
            ))}
            <div
                className="w-9 h-9 rounded-full border-2 border-[#241540] bg-white/10 flex items-center justify-center text-[9px] text-white/50 font-mono"
                style={{ zIndex: 0 }}
            >
                +k
            </div>
        </div>
    );
}

function ContractCard() {
    const items = ['Employment contracts', 'Tax & legal compliance', 'Benefits & contributions', 'HR administration'];
    return (
        <div className="relative self-end mt-4 md:absolute md:top-5 md:right-5 md:mt-0 w-48 bg-background/70 backdrop-blur-sm border border-white/10 rounded-xl p-3 pointer-events-none">
            <div className="flex items-center gap-2 mb-2.5 pb-2 border-b border-white/10">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 10 10" className="w-3 h-3" fill="none">
                        <path d="M1.5 2.5h7M1.5 5h7M1.5 7.5h4" stroke="#FF6A4D" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                </div>
                <div className="space-y-1">
                    <div className="h-1.5 bg-white/25 rounded w-16" />
                    <div className="h-1 bg-white/12 rounded w-10" />
                </div>
            </div>
            {items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 py-[3px]">
                    <div className="w-3.5 h-3.5 rounded-full bg-accent/20 flex-shrink-0 flex items-center justify-center">
                        <svg viewBox="0 0 8 8" className="w-2 h-2" fill="none">
                            <path d="M1 4l2 2 4-4" stroke="#FF6A4D" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span className="text-white/45 text-[10px] font-body">{item}</span>
                </div>
            ))}
        </div>
    );
}

function PayrollFloats() {
    const chips = [
        { amount: '€ 43.8k', label: 'Payroll', style: { top: '16px', right: '100px' } },
        { amount: '€ 2,370', label: 'Contractor', style: { top: '56px', right: '20px' } },
        { amount: '€ 1,500', label: 'Benefits', style: { top: '96px', right: '110px' } },
    ];
    return (
        <div className="relative mt-4 min-h-[120px] md:absolute md:inset-0 md:mt-0 md:min-h-0 pointer-events-none overflow-hidden">
            {chips.map(({ amount, label, style }, i) => (
                <div
                    key={i}
                    className="absolute bg-white/10 rounded-lg px-2.5 py-1.5 flex items-baseline gap-1.5"
                    style={style}
                >
                    <span className="font-mono text-white font-semibold text-xs">{amount}</span>
                    <span className="font-mono text-white/40 text-[10px]">{label}</span>
                </div>
            ))}
            {/* Decorative bar chart */}
            <div className="absolute bottom-6 right-8 flex items-end gap-1">
                {[30, 48, 36, 58, 44, 64, 52].map((h, i) => (
                    <div
                        key={i}
                        className="w-2 rounded-t bg-white/15"
                        style={{ height: `${h}px` }}
                    />
                ))}
            </div>
        </div>
    );
}

function DevicesMockup() {
    return (
        <div className="absolute top-4 right-4 pointer-events-none">
            <svg width="136" height="96" viewBox="0 0 136 96" fill="none">
                {/* Laptop lid */}
                <rect x="4" y="4" width="82" height="54" rx="5" stroke="white" strokeWidth="1.5" opacity="0.25" />
                <rect x="8" y="8" width="74" height="46" rx="3" fill="white" opacity="0.04" />
                {/* Screen content lines */}
                <rect x="13" y="16" width="32" height="2" rx="1" fill="white" opacity="0.18" />
                <rect x="13" y="21" width="52" height="1.5" rx="1" fill="white" opacity="0.10" />
                <rect x="13" y="25.5" width="44" height="1.5" rx="1" fill="white" opacity="0.10" />
                <rect x="13" y="30" width="48" height="1.5" rx="1" fill="white" opacity="0.10" />
                {/* Small window dot */}
                <circle cx="47" cy="40" r="8" fill="#FF6A4D" opacity="0.10" />
                {/* Laptop base */}
                <path d="M0 58h90v3a4 4 0 01-4 4H4a4 4 0 01-4-4v-3z" fill="white" opacity="0.10" />
                {/* Keyboard (top right) */}
                <rect x="102" y="30" width="28" height="18" rx="3" stroke="white" strokeWidth="1" opacity="0.25" />
                <rect x="104" y="33" width="24" height="2" rx="1" fill="white" opacity="0.12" />
                <rect x="104" y="37.5" width="24" height="2" rx="1" fill="white" opacity="0.12" />
                <rect x="104" y="42" width="24" height="2" rx="1" fill="white" opacity="0.12" />
                {/* Earbuds (top right) */}
                <path d="M108 16 Q116 8 124 16" stroke="white" strokeWidth="1.5" opacity="0.20" fill="none" strokeLinecap="round" />
                <rect x="105" y="15" width="6" height="9" rx="3" fill="white" opacity="0.15" />
                <rect x="121" y="15" width="6" height="9" rx="3" fill="white" opacity="0.15" />
            </svg>
        </div>
    );
}

function PartnerNetwork() {
    const satellites = [
        { cx: 255, cy: 28 },
        { cx: 298, cy: 68 },
        { cx: 275, cy: 118 },
        { cx: 320, cy: 40 },
        { cx: 316, cy: 104 },
    ];
    const center = { cx: 210, cy: 75 };
    return (
        <div className="absolute right-0 top-0 bottom-0 w-96 pointer-events-none overflow-hidden">
            <svg viewBox="0 0 360 150" className="w-full h-full" fill="none">
                {/* Outer pulse ring */}
                <circle cx={center.cx} cy={center.cy} r="38" stroke="#FF6A4D" strokeWidth="1" opacity="0.12" />
                <circle cx={center.cx} cy={center.cy} r="52" stroke="#FF6A4D" strokeWidth="0.6" opacity="0.07" />
                {/* Connection lines */}
                {satellites.map((s, i) => (
                    <line
                        key={i}
                        x1={center.cx} y1={center.cy}
                        x2={s.cx} y2={s.cy}
                        stroke="white" strokeWidth="0.8" strokeDasharray="3 4" opacity="0.15"
                    />
                ))}
                {/* Satellite nodes */}
                {satellites.map((s, i) => (
                    <g key={i}>
                        <circle cx={s.cx} cy={s.cy} r="14" fill="#4B1D8F" opacity="0.35" />
                        <circle cx={s.cx} cy={s.cy} r="7" fill="white" opacity="0.30" />
                    </g>
                ))}
                {/* Center node */}
                <circle cx={center.cx} cy={center.cy} r="24" fill="#FF6A4D" opacity="0.15" />
                <circle cx={center.cx} cy={center.cy} r="15" fill="#FF6A4D" opacity="0.35" />
                <circle cx={center.cx} cy={center.cy} r="8" fill="#FF6A4D" opacity="0.85" />
            </svg>
        </div>
    );
}

// ─── Main component ──────────────────────────────────────────────────────────

export default function BentoGrid() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.bento-card',
                { opacity: 0, y: 32 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    stagger: { amount: 0.45 },
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 72%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="support" className="py-24 px-6 md:px-12" style={{ backgroundColor: '#1a0f2e' }}>
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-12 text-center">
                    <p className="font-mono text-accent text-xs uppercase tracking-widest mb-3">Full team support</p>
                    <h2 className="font-sans font-bold text-3xl md:text-4xl text-white">
                        We handle the rest.
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Card 1 — 15k+ (small, 1 col) */}
                    <div className="bento-card relative rounded-2xl border border-white/10 bg-[#241540] p-6 overflow-hidden flex flex-col justify-between min-h-[200px]">
                        <AvatarCluster />
                        <div>
                            <p className="font-sans font-extrabold text-5xl text-white leading-none">15k+</p>
                            <p className="font-body text-white/50 text-sm mt-2 leading-relaxed max-w-[150px]">
                                Engineers in our vetted network across EU &amp; Israel
                            </p>
                        </div>
                    </div>

                    {/* Card 2 — Employer of Record (large, 2 col) */}
                    <div className="bento-card relative md:col-span-2 rounded-2xl border border-white/10 bg-[#241540] p-6 overflow-hidden min-h-[200px] flex flex-col md:block">
                        <div className="max-w-xs relative z-10">
                            <p className="font-sans font-bold text-xl text-white">Employer of Record</p>
                            <p className="font-body text-white/50 text-sm mt-2 leading-relaxed">
                                We take on full employer responsibilities — contracts, compliance, and benefits — so you stay lean and legally protected.
                            </p>
                        </div>
                        <ContractCard />
                    </div>

                    {/* Card 3 — Streamlined Payroll (accent, 2 col) */}
                    <div
                        className="bento-card relative md:col-span-2 rounded-2xl overflow-hidden min-h-[240px] p-6 flex flex-col md:block"
                        style={{ background: 'linear-gradient(135deg, #4B1D8F 0%, #6A2DBE 55%, #7B35C8 100%)' }}
                    >
                        <div className="relative z-10 max-w-[260px]">
                            <p className="font-sans font-bold text-3xl md:text-4xl text-white leading-tight">
                                Streamlined<br />Payroll &<br />Compliance
                            </p>
                            <p className="font-body text-white/60 text-sm mt-3 leading-relaxed">
                                Multi-country payroll and local tax compliance, handled with no friction.
                            </p>
                        </div>
                        <PayrollFloats />
                    </div>

                    {/* Card 4 — Software, Hardware & Office (1 col) */}
                    <div className="bento-card relative rounded-2xl border border-white/10 bg-[#241540] p-6 overflow-hidden min-h-[240px] flex flex-col justify-end">
                        <DevicesMockup />
                        <div className="relative z-10">
                            <p className="font-sans font-bold text-lg text-white leading-snug">
                                Software, Hardware &amp; Office on Demand
                            </p>
                            <p className="font-body text-white/50 text-sm mt-2 leading-relaxed">
                                Laptops, peripherals, desk space — your team equipped from day one.
                            </p>
                        </div>
                    </div>

                    {/* Card 5 — Dedicated Partner Success (full width, 3 col) */}
                    <div className="bento-card relative md:col-span-3 rounded-2xl border border-white/10 bg-[#241540] p-8 overflow-hidden min-h-[160px]">
                        <PartnerNetwork />
                        <div className="relative z-10 max-w-lg">
                            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">
                                Technical team backed
                            </p>
                            <p className="font-sans font-bold text-2xl text-white">
                                Dedicated Partner Success
                            </p>
                            <p className="font-body text-white/50 text-sm mt-3 leading-relaxed">
                                A success manager backed by our in-house technical team keeps your extension aligned, performing, and growing.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
