'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check, ArrowLeft } from 'lucide-react';
import Footer from "@/components/Footer";
import Link from 'next/link';

function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-[#FAF7F2]">
            {/* Hero Section */}
            <section className="relative bg-[#2c2420] py-24 md:py-32">
                {/* Bouton retour */}
                <Link
                    href="/"
                    className="absolute top-6 left-6 md:top-8 md:left-8 z-20 inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                >
                    <ArrowLeft size={18} />
                    <span>Retour</span>
                </Link>

                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 text-center">
                    <p className="text-[#A18167] text-xs tracking-[0.25em] uppercase font-medium mb-6">
                        Contact
                    </p>
                    <h1 className="font-title text-4xl md:text-5xl lg:text-6xl mb-6 text-white font-semibold">
                        Parlons chocolat
                    </h1>
                    <p className="text-lg text-white/70 max-w-xl mx-auto">
                        Une question ? Un projet sur mesure ? Nous sommes à votre écoute.
                    </p>
                </div>
            </section>

            {/* Cartes de contact */}
            <section className="py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Adresse */}
                        <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                            <div className="w-12 h-12 bg-[#2c2420] rounded-full flex items-center justify-center mb-6">
                                <MapPin size={20} className="text-white" />
                            </div>
                            <h3 className="font-title text-lg text-[#2c2420] font-semibold mb-3">
                                Adresse
                            </h3>
                            <p className="text-[#6B5344] leading-relaxed">
                                Rue de la Chocolaterie 15<br />
                                7020 Nimy, Belgique
                            </p>
                        </div>

                        {/* Téléphone */}
                        <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                            <div className="w-12 h-12 bg-[#2c2420] rounded-full flex items-center justify-center mb-6">
                                <Phone size={20} className="text-white" />
                            </div>
                            <h3 className="font-title text-lg text-[#2c2420] font-semibold mb-3">
                                Téléphone
                            </h3>
                            <a href="tel:+32123456789" className="text-[#6B5344] hover:text-[#2c2420] transition-colors">
                                +32 65 12 34 56
                            </a>
                            <p className="text-[#A18167] text-sm mt-2">Du lundi au samedi</p>
                        </div>

                        {/* Email */}
                        <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                            <div className="w-12 h-12 bg-[#2c2420] rounded-full flex items-center justify-center mb-6">
                                <Mail size={20} className="text-white" />
                            </div>
                            <h3 className="font-title text-lg text-[#2c2420] font-semibold mb-3">
                                Email
                            </h3>
                            <a href="mailto:contact@doutrelepont.be" className="text-[#6B5344] hover:text-[#2c2420] transition-colors">
                                contact@doutrelepont.be
                            </a>
                            <p className="text-[#A18167] text-sm mt-2">Réponse sous 24h</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Formulaire + Horaires */}
            <section className="pb-16 md:pb-24">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Formulaire */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl p-8 md:p-10">
                                <div className="mb-8">
                                    <h2 className="font-title text-2xl md:text-3xl text-[#2c2420] font-semibold mb-2">
                                        Envoyez-nous un message
                                    </h2>
                                    <p className="text-[#6B5344]">
                                        Nous vous répondrons dans les plus brefs délais
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-[#2c2420] mb-2">
                                                Nom complet *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-[#FAF7F2] border border-transparent rounded-xl focus:border-[#2c2420] focus:ring-0 outline-none transition-colors text-[#2c2420]"
                                                placeholder="Jean Dupont"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-[#2c2420] mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-[#FAF7F2] border border-transparent rounded-xl focus:border-[#2c2420] focus:ring-0 outline-none transition-colors text-[#2c2420]"
                                                placeholder="jean@exemple.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-[#2c2420] mb-2">
                                                Téléphone
                                            </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-[#FAF7F2] border border-transparent rounded-xl focus:border-[#2c2420] focus:ring-0 outline-none transition-colors text-[#2c2420]"
                                                placeholder="+32 123 45 67 89"
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="subject" className="block text-sm font-medium text-[#2c2420] mb-2">
                                                Sujet *
                                            </label>
                                            <select
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 bg-[#FAF7F2] border border-transparent rounded-xl focus:border-[#2c2420] focus:ring-0 outline-none transition-colors text-[#2c2420]"
                                            >
                                                <option value="">Choisissez...</option>
                                                <option value="commande">Commande personnalisée</option>
                                                <option value="information">Information produit</option>
                                                <option value="evenement">Événement</option>
                                                <option value="autre">Autre demande</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-[#2c2420] mb-2">
                                            Votre message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 bg-[#FAF7F2] border border-transparent rounded-xl focus:border-[#2c2420] focus:ring-0 outline-none transition-colors resize-none text-[#2c2420]"
                                            placeholder="Décrivez votre demande..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="w-full bg-[#2c2420] hover:bg-[#3d322c] text-white font-medium py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {status === 'sending' ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                <span>Envoi en cours...</span>
                                            </>
                                        ) : status === 'success' ? (
                                            <>
                                                <Check size={20} />
                                                <span>Message envoyé !</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Envoyer le message</span>
                                                <Send size={18} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Horaires */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl p-8 sticky top-8">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-[#2c2420] rounded-full flex items-center justify-center">
                                        <Clock size={20} className="text-white" />
                                    </div>
                                    <h3 className="font-title text-xl text-[#2c2420] font-semibold">
                                        Horaires
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { day: 'Lundi', hours: '9h – 18h', open: true },
                                        { day: 'Mardi', hours: '9h – 18h', open: true },
                                        { day: 'Mercredi', hours: '9h – 18h', open: true },
                                        { day: 'Jeudi', hours: '9h – 18h', open: true },
                                        { day: 'Vendredi', hours: '9h – 18h', open: true },
                                        { day: 'Samedi', hours: '9h – 17h', open: true },
                                        { day: 'Dimanche', hours: 'Fermé', open: false },
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center py-3 border-b border-[#2c2420]/10 last:border-0"
                                        >
                                            <span className="text-[#6B5344]">{item.day}</span>
                                            <span className={item.open ? 'text-[#2c2420] font-medium' : 'text-[#A18167]'}>
                                                {item.hours}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-[#2c2420]/10">
                                    <p className="text-sm text-[#6B5344]">
                                        <span className="font-medium text-[#2c2420]">Sur rendez-vous</span> pour vos commandes spéciales
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Google Maps */}
            <section className="pb-16 md:pb-24">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    <div className="mb-10">
                        <p className="text-[#A18167] text-xs tracking-[0.2em] uppercase font-medium mb-3">
                            Localisation
                        </p>
                        <h2 className="font-title text-2xl md:text-3xl text-[#2c2420] font-semibold">
                            Nous trouver
                        </h2>
                    </div>

                    <div className="rounded-2xl overflow-hidden h-[400px] md:h-[500px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20140.463837890625!2d3.913567!3d50.533333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c2479b0c8c4b4d%3A0x40099ab2f4d5130!2s7050%20Jurbise%2C%20Belgium!5e0!3m2!1sen!2sus!4v1234567890"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Notre localisation"
                        />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default ContactPage;