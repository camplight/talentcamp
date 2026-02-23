import React, { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import BentoGrid from './components/BentoGrid';
import Protocol from './components/Protocol';
import Economics from './components/Economics';
import Community from './components/Community';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    useLayoutEffect(() => {
        // Smoother scroll logic setup if required or global refresh
        ScrollTrigger.refresh();
    }, []);

    return (
        <div className="min-h-screen bg-background text-white font-body selection:bg-accent/30 selection:text-white">
            <Navbar />

            <main>
                <Hero />
                <Features />
                <Philosophy />
                <BentoGrid />
                <Protocol />
                <Economics />
                <Community />
            </main>

            <Footer />
        </div>
    );
}
