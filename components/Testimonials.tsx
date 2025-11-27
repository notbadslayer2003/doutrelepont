'use client';

import { useState, useEffect, useCallback } from 'react';

interface Review {
    id: number;
    name: string;
    text: string;
    product: string;
}

const reviews: Review[] = [
    {
        id: 1,
        name: "Marie D.",
        text: "Des pralines absolument divines ! Le chocolat fond en bouche avec une délicatesse rare. Je recommande vivement.",
        product: "Pralines Noisettes"
    },
    {
        id: 2,
        name: "Jean-Pierre M.",
        text: "Meilleur glacier de la région sans aucun doute. Les parfums sont authentiques et on sent vraiment la qualité.",
        product: "Glace Pistache"
    },
    {
        id: 3,
        name: "Sophie L.",
        text: "Le tea-room est un petit coin de paradis. L'accueil chaleureux et les créations chocolatées font de chaque visite un moment unique.",
        product: "Tea-room"
    },
    {
        id: 4,
        name: "Philippe R.",
        text: "J'ai commandé un assortiment pour un anniversaire et tout le monde était enchanté. Saveurs raffinées et présentation soignée.",
        product: "Coffret Découverte"
    },
];

function Reviews() {
    const [active, setActive] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const next = useCallback(() => {
        setActive((prev) => (prev + 1) % reviews.length);
    }, []);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(next, 5000);
        return () => clearInterval(interval);
    }, [isPaused, next]);

    return (
        <section className="bg-white py-24 md:py-32">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

                    {/* Colonne gauche : Titre + Stats */}
                    <div>
                        <p className="text-[#8b7355] text-xs tracking-[0.2em] uppercase font-medium mb-4">
                            Témoignages
                        </p>
                        <h2 className="font-title text-[#2c2420] text-4xl md:text-5xl font-semibold leading-tight mb-8">
                            Ce que disent nos clients
                        </h2>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[#2c2420]/10">
                            <div>
                                <span className="block text-[#2c2420] text-3xl font-semibold font-title">500+</span>
                                <span className="text-[#8b7355] text-sm">clients satisfaits</span>
                            </div>
                            <div>
                                <span className="block text-[#2c2420] text-3xl font-semibold font-title">4.9</span>
                                <span className="text-[#8b7355] text-sm">note moyenne</span>
                            </div>
                            <div>
                                <span className="block text-[#2c2420] text-3xl font-semibold font-title">20+</span>
                                <span className="text-[#8b7355] text-sm">ans d'expérience</span>
                            </div>
                        </div>
                    </div>

                    {/* Colonne droite : Carousel */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Review Card */}
                        <div className="bg-[#faf8f5] rounded-3xl p-8 md:p-10 min-h-[280px] flex flex-col justify-between">
                            {/* Étoiles */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Texte */}
                            <p className="text-[#2c2420] text-lg md:text-xl leading-relaxed mb-8 flex-1">
                                "{reviews[active].text}"
                            </p>

                            {/* Auteur */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#2c2420] flex items-center justify-center text-white font-medium">
                                        {reviews[active].name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-[#2c2420] font-medium">{reviews[active].name}</p>
                                        <p className="text-[#8b7355] text-sm">{reviews[active].product}</p>
                                    </div>
                                </div>

                                {/* Navigation */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setActive((prev) => (prev - 1 + reviews.length) % reviews.length)}
                                        className="w-10 h-10 rounded-full border border-[#2c2420]/20 flex items-center justify-center text-[#2c2420] hover:bg-[#2c2420] hover:text-white transition-all duration-300"
                                        aria-label="Avis précédent"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={next}
                                        className="w-10 h-10 rounded-full border border-[#2c2420]/20 flex items-center justify-center text-[#2c2420] hover:bg-[#2c2420] hover:text-white transition-all duration-300"
                                        aria-label="Avis suivant"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Indicateurs */}
                        <div className="flex justify-center gap-2 mt-6">
                            {reviews.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActive(index)}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        index === active ? 'w-8 bg-[#2c2420]' : 'w-2 bg-[#2c2420]/20'
                                    }`}
                                    aria-label={`Aller à l'avis ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Reviews;