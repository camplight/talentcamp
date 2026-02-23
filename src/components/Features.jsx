import { useEffect, useState } from 'react';

export default function Features() {
    return (
        <section id="features" className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
            <div className="mb-16">
                <h2 className="font-sans text-3xl md:text-5xl font-bold tracking-tight">
                    Why Engineering Leaders Choose Us
                </h2>
                <p className="mt-4 font-body text-white/60 max-w-2xl">
                    A focused, honest approach to team extension — built on deep talent access, transparent economics, and long-term accountability.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <VettingPipeline />
                <CostBreakdown />
                <GuaranteeFlow />
            </div>
        </section>
    );
}

// ─── Card 1: Vetting Pipeline ────────────────────────────────────────────────

const VETTING_STEPS = [
    { label: 'Cultural Interview', detail: '45–60 min deep-dive' },
    { label: 'Technical Assessment', detail: 'Real-world validation' },
    { label: 'Expert Validation', detail: 'Senior review panel' },
    { label: 'Production Ready', detail: 'Placed or featured' },
];

function VettingPipeline() {
    const [activeStep, setActiveStep] = useState(-1);

    useEffect(() => {
        let timeoutId;
        let step = 0;

        const advance = () => {
            setActiveStep(step);
            step++;
            if (step < VETTING_STEPS.length) {
                timeoutId = setTimeout(advance, 900);
            } else {
                timeoutId = setTimeout(() => {
                    setActiveStep(-1);
                    timeoutId = setTimeout(() => {
                        step = 0;
                        advance();
                    }, 700);
                }, 3000);
            }
        };

        timeoutId = setTimeout(advance, 600);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <div className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden h-80 flex flex-col">
            <h3 className="font-sans font-bold text-xl mb-1">15,000+ Engineers. Rigorously Vetted.</h3>
            <p className="font-body text-sm text-white/60 mb-5">
                We tap a pool of 15,000+ engineers and find your exact fit through a 4-stage vetting process.
            </p>

            <div className="flex-1 flex flex-col justify-center gap-2">
                {VETTING_STEPS.map((step, i) => {
                    const isDone = i < activeStep;
                    const isActive = i === activeStep;
                    return (
                        <div
                            key={i}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all duration-500 ${
                                isActive ? 'border-primary/50 bg-primary/10' :
                                isDone   ? 'border-accent/30 bg-accent/5' :
                                           'border-white/5 bg-transparent'
                            }`}
                        >
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 transition-all duration-500 ${
                                isDone   ? 'bg-accent text-background' :
                                isActive ? 'bg-primary text-background' :
                                           'bg-white/10 text-white/20'
                            }`}>
                                {isDone ? '✓' : i + 1}
                            </div>
                            <span className={`font-sans text-sm font-medium transition-colors duration-500 ${
                                isActive || isDone ? 'text-white' : 'text-white/25'
                            }`}>
                                {step.label}
                            </span>
                            {isActive && (
                                <span className="ml-auto font-mono text-[10px] text-primary/70 truncate">
                                    {step.detail}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Card 2: Cost Breakdown ───────────────────────────────────────────────────

const COST_LINES = [
    { label: 'Talent Compensation', pct: 80, color: 'bg-primary' },
    { label: 'Employer Costs & Benefits', pct: 8, color: 'bg-primary/50' },
    { label: 'HR, Payroll & Compliance', pct: 12, color: 'bg-accent' },
];

function CostBreakdown() {
    const [revealed, setRevealed] = useState(0);

    useEffect(() => {
        let timeoutId;
        let n = 1;

        const reveal = () => {
            if (n <= COST_LINES.length) {
                setRevealed(n);
                n++;
                timeoutId = setTimeout(reveal, 800);
            } else {
                timeoutId = setTimeout(() => {
                    setRevealed(0);
                    n = 1;
                    timeoutId = setTimeout(reveal, 500);
                }, 4000);
            }
        };

        timeoutId = setTimeout(reveal, 600);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <div className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 shadow-xl relative overflow-hidden h-80 flex flex-col">
            <h3 className="font-sans font-bold text-xl mb-1">No Surprises. Ever.</h3>
            <p className="font-body text-sm text-white/60 mb-6">
                Transparent pricing — know exactly what every euro covers.
            </p>

            <div className="flex-1 flex flex-col justify-center gap-4">
                {COST_LINES.map((line, i) => (
                    <div key={i}>
                        <div className="flex justify-between items-center mb-1.5">
                            <span className={`font-mono text-xs transition-colors duration-500 ${revealed > i ? 'text-white/80' : 'text-white/15'}`}>
                                {line.label}
                            </span>
                            <span className={`font-mono text-xs font-bold transition-colors duration-500 ${revealed > i ? 'text-accent' : 'text-white/10'}`}>
                                {line.pct}%
                            </span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${line.color} rounded-full transition-all duration-700 ease-out`}
                                style={{ width: revealed > i ? `${line.pct}%` : '0%' }}
                            />
                        </div>
                    </div>
                ))}

                <div className={`pt-3 border-t border-white/10 flex justify-between items-center transition-all duration-700 ${revealed >= COST_LINES.length ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="font-sans text-xs text-white/40">Predictable. No hidden fees.</span>
                    <span className="font-mono text-xs text-accent font-bold">Transparent ✓</span>
                </div>
            </div>
        </div>
    );
}

// ─── Card 3: Guarantee Flow ───────────────────────────────────────────────────

const GUARANTEE_EVENTS = [
    { label: 'Engineer starts', tag: 'Day 1' },
    { label: '90-day guarantee active', tag: 'Protected' },
    { label: '3–5 profiles shortlisted', tag: 'If needed' },
    { label: 'Replacement placed', tag: 'No extra fee' },
];

function GuaranteeFlow() {
    const [activeEvent, setActiveEvent] = useState(-1);

    useEffect(() => {
        let timeoutId;
        let step = 0;

        const advance = () => {
            setActiveEvent(step);
            step++;
            if (step < GUARANTEE_EVENTS.length) {
                timeoutId = setTimeout(advance, 900);
            } else {
                timeoutId = setTimeout(() => {
                    setActiveEvent(-1);
                    timeoutId = setTimeout(() => {
                        step = 0;
                        advance();
                    }, 700);
                }, 3500);
            }
        };

        timeoutId = setTimeout(advance, 600);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <div className="bg-background-light/5 border border-white/10 rounded-[2rem] p-8 shadow-xl relative overflow-hidden h-80 flex flex-col">
            <h3 className="font-sans font-bold text-xl mb-1">Hire with Confidence</h3>
            <p className="font-body text-sm text-white/60 mb-5">
                Long-term fit is the goal. We make it right if it's not.
            </p>

            <div className="flex-1 flex flex-col justify-center">
                <div className="relative pl-4">
                    {GUARANTEE_EVENTS.map((event, i) => {
                        const isDone = i < activeEvent;
                        const isActive = i === activeEvent;
                        return (
                            <div key={i} className="relative flex items-start gap-3 pb-4 last:pb-0">
                                {i < GUARANTEE_EVENTS.length - 1 && (
                                    <div
                                        className={`absolute left-[5px] top-4 w-px transition-colors duration-500 ${isDone ? 'bg-accent/40' : 'bg-white/10'}`}
                                        style={{ height: 'calc(100% - 4px)' }}
                                    />
                                )}
                                <div className={`relative z-10 w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 transition-all duration-500 ${
                                    isDone   ? 'bg-accent' :
                                    isActive ? 'bg-primary ring-2 ring-primary/30 scale-125' :
                                               'bg-white/15'
                                }`} />
                                <div>
                                    <div className={`font-sans text-sm font-medium leading-tight transition-colors duration-500 ${
                                        isActive || isDone ? 'text-white' : 'text-white/25'
                                    }`}>
                                        {event.label}
                                    </div>
                                    <div className={`font-mono text-[10px] mt-0.5 transition-colors duration-500 ${
                                        isDone   ? 'text-accent/60' :
                                        isActive ? 'text-primary/80' :
                                                   'text-white/15'
                                    }`}>
                                        {event.tag}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
