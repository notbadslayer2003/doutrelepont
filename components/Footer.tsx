'use client';

import Link from 'next/link';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
    return (
        <footer className="bg-[#2c2420] text-white">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

                {/* Section principale */}
                <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

                    {/* Colonne 1 : Marque */}
                    <div className="lg:col-span-1">
                        <h3 className="font-title text-2xl font-semibold mb-4">
                            Doutrelepont
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
                            Chocolatier artisan à Nimy depuis 2004. Des créations authentiques, façonnées avec passion.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-[#2c2420] transition-all duration-300"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white hover:text-[#2c2420] transition-all duration-300"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Colonne 2 : Navigation */}
                    <div>
                        <h4 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-6">
                            Navigation
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { href: '/', label: 'Accueil' },
                                { href: '/product', label: 'Nos créations' },
                                { href: '/#chef', label: 'L\'artisan' },
                                { href: '/contact', label: 'Contact' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 hover:text-white text-sm transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Colonne 3 : Horaires */}
                    <div>
                        <h4 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-6">
                            Horaires
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex justify-between text-white/70">
                                <span>Lun – Ven</span>
                                <span className="text-white">9h – 18h</span>
                            </li>
                            <li className="flex justify-between text-white/70">
                                <span>Samedi</span>
                                <span className="text-white">9h – 17h</span>
                            </li>
                            <li className="flex justify-between text-white/70">
                                <span>Dimanche</span>
                                <span className="text-white/40">Fermé</span>
                            </li>
                        </ul>
                    </div>

                    {/* Colonne 4 : Contact */}
                    <div>
                        <h4 className="text-sm tracking-[0.15em] uppercase text-white/40 mb-6">
                            Contact
                        </h4>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <a
                                    href="https://maps.google.com/?q=Nimy,Belgium"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
                                >
                                    <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                                    <span>Rue du Chocolat 123<br />7020 Nimy, Belgique</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+32123456789"
                                    className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                                >
                                    <Phone size={18} className="flex-shrink-0" />
                                    <span>+32 (0)65 12 34 56</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:contact@doutrelepont.be"
                                    className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                                >
                                    <Mail size={18} className="flex-shrink-0" />
                                    <span>contact@doutrelepont.be</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Ligne de séparation */}
                <div className="border-t border-white/10"></div>

                {/* Section bas */}
                <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
                    <p>© {new Date().getFullYear()} Doutrelepont. Tous droits réservés.</p>
                    <div className="flex gap-6">
                        <Link href="/mentions-legales" className="hover:text-white/70 transition-colors">
                            Mentions légales
                        </Link>
                        <Link href="/confidentialite" className="hover:text-white/70 transition-colors">
                            Confidentialité
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;