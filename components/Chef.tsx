'use client';

import Image from 'next/image';

function Chef() {
    return (
        <section id="chef" className="bg-white py-24 md:py-32">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Image */}
                    <div className="relative">
                        <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden">
                            <Image
                                src="/images/patron.png"
                                alt="Georges Doutrelepont - Maître chocolatier"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Badge expérience */}
                        <div className="absolute -bottom-6 right-4 lg:right-0 lg:-right-6 bg-[#2c2420] text-white rounded-2xl p-5 shadow-xl">
                            <span className="block text-3xl font-semibold font-title">2004</span>
                            <span className="text-white/70 text-sm">Depuis</span>
                        </div>
                    </div>

                    {/* Contenu */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <p className="text-[#8b7355] text-sm tracking-[0.2em] uppercase font-medium">
                                L'artisan
                            </p>
                            <h2 className="font-title text-[#2c2420] text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                                Georges<br />Doutrelepont
                            </h2>
                        </div>

                        <div className="space-y-5 text-[#5c4d42] text-base md:text-lg leading-relaxed">
                            <p>
                                Depuis 2004, je crée chaque jour des pralines et des glaces
                                artisanales dans mon atelier de Nimy. Une passion qui m'a mené
                                jusqu'au premier concours hainuyer de pralines en 2008.
                            </p>
                            <p>
                                Je travaille uniquement avec des ingrédients d'exception —
                                fèves de cacao sélectionnées, noisettes du Piémont,
                                pistaches parfumées — pour des créations authentiques.
                            </p>
                        </div>

                        {/* Points clés */}
                        <div className="grid grid-cols-3 gap-6 py-8 border-y border-[#2c2420]/10">
                            <div className="text-center">
                                <span className="block text-[#2c2420] text-2xl md:text-3xl font-semibold font-title">20+</span>
                                <span className="text-[#8b7355] text-xs md:text-sm">ans d'expérience</span>
                            </div>
                            <div className="text-center">
                                <span className="block text-[#2c2420] text-2xl md:text-3xl font-semibold font-title">100%</span>
                                <span className="text-[#8b7355] text-xs md:text-sm">artisanal</span>
                            </div>
                            <div className="text-center">
                                <span className="block text-[#2c2420] text-2xl md:text-3xl font-semibold font-title">1er</span>
                                <span className="text-[#8b7355] text-xs md:text-sm">prix 2008</span>
                            </div>
                        </div>

                        <a
                            href="/product"
                            className="inline-flex items-center gap-3 bg-[#2c2420] text-white px-8 py-4 rounded-full hover:bg-[#3d322c] transition-colors duration-300 text-sm font-medium"
                        >
                            Découvrir nos créations
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Chef;