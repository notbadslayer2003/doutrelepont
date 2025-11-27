'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

interface NavLink {
    href: string;
    label: string;
}

interface NavbarProps {
    links?: NavLink[];
    showContact?: boolean;
    variant?: 'light' | 'dark';
}

const defaultNavLinks: NavLink[] = [
    { href: '/', label: 'Accueil' },
    { href: '/nos-produits', label: 'Créations' },
    { href: '/qui-suis-je', label: 'L\'artisan' },
];

function Navbar({ links = defaultNavLinks, showContact = true, variant = 'light' }: NavbarProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const isDark = variant === 'dark';

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isMenuOpen]);

    return (
        <nav className="py-6 px-8 md:px-12 lg:px-16 xl:px-20">
            <div className="flex items-center justify-between md:justify-end">

                {/* Logo mobile */}
                <Link href="/" className="md:hidden font-title text-white text-lg font-semibold">
                    Doutrelepont
                </Link>

                {/* Navigation Desktop */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-sm font-medium transition-colors ${
                                isDark
                                    ? 'text-white/70 hover:text-white'
                                    : 'text-[#6B5344] hover:text-[#3D2314]'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    {showContact && (
                        <Link
                            href="/contact"
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                                isDark
                                    ? 'bg-white text-[#2c2420] hover:bg-[#A18167] hover:text-white'
                                    : 'bg-[#3D2314] text-white hover:bg-[#5C3D2E]'
                            }`}
                        >
                            Contact
                        </Link>
                    )}
                </div>

                {/* Burger mobile */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden w-10 h-10 flex items-center justify-center z-50 relative"
                    aria-label="Menu"
                >
                    <div className="w-6 h-5 relative">
                        <span className={`absolute left-0 h-0.5 bg-white transition-all duration-300 ${
                            isMenuOpen ? 'w-6 top-2 rotate-45' : 'w-6 top-0'
                        }`} />
                        <span className={`absolute left-0 top-2 h-0.5 bg-white transition-all duration-300 ${
                            isMenuOpen ? 'w-0 opacity-0' : 'w-4 opacity-100'
                        }`} />
                        <span className={`absolute left-0 h-0.5 bg-white transition-all duration-300 ${
                            isMenuOpen ? 'w-6 top-2 -rotate-45' : 'w-6 top-4'
                        }`} />
                    </div>
                </button>
            </div>

            {/* Menu Mobile Fullscreen */}
            <div className={`md:hidden fixed inset-0 bg-[#2c2420] z-40 transition-all duration-500 ${
                isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
            }`}>
                <div className="flex flex-col items-center justify-center h-full gap-6">
                    {links.map((link, i) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`font-title text-white text-3xl font-medium hover:text-[#A18167] transition-all duration-500 ${
                                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                            }`}
                            style={{ transitionDelay: `${i * 75}ms` }}
                        >
                            {link.label}
                        </Link>
                    ))}

                    {showContact && (
                        <Link
                            href="/contact"
                            onClick={() => setIsMenuOpen(false)}
                            className={`mt-4 bg-white text-[#2c2420] px-10 py-4 rounded-full text-lg font-medium transition-all duration-500 hover:bg-[#A18167] hover:text-white ${
                                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                            }`}
                            style={{ transitionDelay: `${links.length * 75}ms` }}
                        >
                            Contact
                        </Link>
                    )}

                    {/* Réseaux sociaux */}
                    <div className={`flex gap-4 mt-10 transition-all duration-500 ${
                        isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    }`} style={{ transitionDelay: `${(links.length + 1) * 75}ms` }}>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#2c2420] transition-all duration-300"
                        >
                            <Instagram size={20} />
                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:bg-white hover:text-[#2c2420] transition-all duration-300"
                        >
                            <Facebook size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;