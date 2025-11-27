'use client';

import Image from 'next/image';
import Navbar from './Navbar';

function Header() {
    return (
        <header className="relative overflow-hidden">
            <div className="flex flex-col md:flex-row min-h-screen">
                {/* Image à gauche */}
                <div className="w-full md:w-1/2 h-screen md:h-auto relative">
                    <Image
                        src="/images/img_header.jpg"
                        alt="Chocolats artisanaux Doutrelepont"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30 md:hidden"></div>
                </div>

                {/* Section Droite */}
                <div className="absolute md:relative inset-0 md:inset-auto w-full md:w-1/2 bg-transparent md:bg-[#2c2420] flex flex-col">
                    <Navbar variant="dark" />

                    {/* Contenu Principal */}
                    <div className="flex-1 flex flex-col justify-center px-8 md:px-12 lg:px-16 xl:px-20 pb-12 md:py-16">

                        {/* Badge */}
                        <p className="text-white/80 md:text-[#A18167] text-xs tracking-[0.25em] uppercase font-medium mb-6">
                            Chocolaterie artisanale · Nimy
                        </p>

                        {/* Titre */}
                        <h1 className="font-title text-white text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-semibold leading-[0.95] tracking-tight mb-6">
                            Doutrelepont
                        </h1>

                        {/* Description */}
                        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-sm mb-10">
                            Des créations chocolatées façonnées à la main, avec passion et authenticité depuis 2004.
                        </p>

                        {/* Boutons */}
                        <div className="flex flex-wrap gap-3 mb-12">
                            <a
                                href="/product"
                                className="inline-flex items-center gap-2 bg-white text-[#2c2420] px-7 py-3.5 rounded-full hover:bg-[#A18167] hover:text-white transition-all duration-300 text-sm font-medium"
                            >
                                Nos créations
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                            <a
                                href="/contact"
                                className="inline-flex items-center px-7 py-3.5 rounded-full border border-white/30 text-white hover:bg-white/10 transition-all duration-300 text-sm font-medium"
                            >
                                Nous trouver
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-10 pt-8 border-t border-white/15">
                            <div>
                                <span className="block text-white text-2xl font-semibold font-title">20+</span>
                                <span className="text-[#A18167] text-xs">ans d'expérience</span>
                            </div>
                            <div>
                                <span className="block text-white text-2xl font-semibold font-title">100%</span>
                                <span className="text-[#A18167] text-xs">fait main</span>
                            </div>
                            <div>
                                <span className="block text-white text-2xl font-semibold font-title">2008</span>
                                <span className="text-[#A18167] text-xs">1er prix hainuyer</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;