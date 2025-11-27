'use client';

import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import Link from "next/link";
import Footer from "@/components/Footer";

interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    description: string;
    longDescription: string;
    image: string;
}

function ProductsPage() {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [activeFilter, setActiveFilter] = useState<string>('Tous');

    const products: Product[] = [
        {
            id: 1,
            name: "Praline Noisette du Piémont",
            category: "Pralines",
            price: 2.50,
            description: "Praliné onctueux aux noisettes du Piémont",
            longDescription: "Un praliné d'exception élaboré avec des noisettes du Piémont IGP, torréfiées à la perfection. L'enrobage de chocolat noir 70% révèle des notes intenses et une texture fondante.",
            image: "/images/img3.jpg"
        },
        {
            id: 2,
            name: "Truffe Champagne",
            category: "Truffes",
            price: 2.80,
            description: "Ganache au champagne rosé",
            longDescription: "Une création raffinée où le champagne rosé s'unit à une ganache veloutée de chocolat blanc. Roulée délicatement dans du cacao pur.",
            image: "/images/img5.jpg"
        },
        {
            id: 3,
            name: "Tablette Noir Intense 85%",
            category: "Tablettes",
            price: 6.50,
            description: "Chocolat noir pur origine Madagascar",
            longDescription: "Notre tablette signature aux fèves de cacao de Madagascar. Un chocolat puissant à 85% de cacao, aux notes fruitées de fruits rouges.",
            image: "/images/img6.jpg"
        },
        {
            id: 4,
            name: "Mendiants Assortis",
            category: "Spécialités",
            price: 4.20,
            description: "Palets de chocolat garnis de fruits secs",
            longDescription: "Des palets de chocolat noir, au lait et blanc, généreusement garnis de fruits secs sélectionnés : amandes, noisettes, pistaches.",
            image: "/images/img7.jpg"
        },
        {
            id: 5,
            name: "Praline Café Arabica",
            category: "Pralines",
            price: 2.60,
            description: "Ganache café corsé et chocolat au lait",
            longDescription: "Une ganache onctueuse au café arabica d'exception, mariée au chocolat au lait 45%. La coque croustillante révèle un cœur fondant.",
            image: "/images/img3.jpg"
        },
        {
            id: 6,
            name: "Glace Stracciatella",
            category: "Glaces",
            price: 5.50,
            description: "Crème glacée vanille et éclats de chocolat",
            longDescription: "Notre glace artisanale à la vanille bourbon de Madagascar, parsemée d'éclats de chocolat noir 70%. Préparée quotidiennement.",
            image: "/images/img5.jpg"
        },
        {
            id: 7,
            name: "Tablette Lait Caramel Salé",
            category: "Tablettes",
            price: 6.80,
            description: "Chocolat au lait avec caramel au beurre salé",
            longDescription: "Une tablette gourmande de chocolat au lait 45% parsemée d'inclusions de caramel au beurre salé de Bretagne.",
            image: "/images/img6.jpg"
        },
        {
            id: 8,
            name: "Rocher Praliné",
            category: "Spécialités",
            price: 3.20,
            description: "Praliné croustillant aux noisettes caramélisées",
            longDescription: "Un classique revisité : praliné maison aux noisettes caramélisées, enrobé de chocolat au lait et parsemé d'éclats de noisettes.",
            image: "/images/img7.jpg"
        },
        {
            id: 9,
            name: "Truffe Framboise",
            category: "Truffes",
            price: 2.70,
            description: "Cœur fondant framboise et ganache chocolat",
            longDescription: "Une truffe délicate où le fruité intense de la framboise rencontre la profondeur du chocolat noir 65%.",
            image: "/images/img3.jpg"
        },
        {
            id: 10,
            name: "Praline Pistache",
            category: "Pralines",
            price: 3.00,
            description: "Praliné à la pistache de Sicile",
            longDescription: "Un praliné d'exception à la pistache verte de Sicile, enrobé de chocolat blanc. Une expérience raffinée.",
            image: "/images/img5.jpg"
        },
        {
            id: 11,
            name: "Glace Chocolat Noir",
            category: "Glaces",
            price: 5.50,
            description: "Intense et onctueuse au chocolat noir 70%",
            longDescription: "Une glace au chocolat comme vous n'en avez jamais goûté. Préparée avec notre chocolat noir 70%.",
            image: "/images/img6.jpg"
        },
        {
            id: 12,
            name: "Assortiment Découverte",
            category: "Coffrets",
            price: 32.00,
            description: "Coffret de 12 pralines variées",
            longDescription: "Notre sélection signature réunissant 12 pralines parmi nos meilleures créations. Idéal pour offrir ou se faire plaisir.",
            image: "/images/img7.jpg"
        }
    ];

    const categories = ['Tous', ...Array.from(new Set(products.map(p => p.category)))];

    const filteredProducts = activeFilter === 'Tous'
        ? products
        : products.filter(p => p.category === activeFilter);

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
                        Notre collection
                    </p>
                    <h1 className="font-title text-4xl md:text-5xl lg:text-6xl mb-6 text-white font-semibold">
                        Nos créations
                    </h1>
                    <p className="text-lg text-white/70 max-w-xl mx-auto">
                        Découvrez notre gamme de chocolats artisanaux
                    </p>
                </div>
            </section>

            {/* Filtres */}
            <section className="py-8 bg-white border-b border-[#2c2420]/10 sticky top-0 z-30">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 md:flex-wrap md:justify-center">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                                    activeFilter === cat
                                        ? 'bg-[#2c2420] text-white'
                                        : 'bg-[#FAF7F2] text-[#6B5344] hover:bg-[#2c2420]/10'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Grille de Produits */}
            <section className="py-16 md:py-20">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <button
                                key={product.id}
                                onClick={() => setSelectedProduct(product)}
                                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 text-left flex flex-col"
                            >
                                {/* Image */}
                                <div className="relative aspect-square overflow-hidden flex-shrink-0">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-white text-[#2c2420] text-sm font-semibold px-3 py-1.5 rounded-full shadow-md">
                                            {product.price.toFixed(2)} €
                                        </span>
                                    </div>
                                </div>

                                {/* Contenu avec hauteurs fixes pour alignement */}
                                <div className="p-5 flex flex-col flex-grow">
                                    {/* Catégorie - hauteur fixe */}
                                    <span className="text-[#A18167] text-xs tracking-wide uppercase h-4 block">
                                        {product.category}
                                    </span>

                                    {/* Nom - hauteur fixe avec line-clamp */}
                                    <h3 className="font-title text-lg font-semibold text-[#2c2420] mt-2 mb-3 group-hover:text-[#A18167] transition-colors h-14 line-clamp-2">
                                        {product.name}
                                    </h3>

                                    {/* Description - hauteur fixe avec line-clamp */}
                                    <p className="text-sm text-[#6B5344] line-clamp-2 h-10">
                                        {product.description}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-16 md:pb-24">
                <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
                    <div className="bg-white rounded-2xl p-8 md:p-12">
                        <h2 className="font-title text-2xl md:text-3xl text-[#2c2420] font-semibold mb-4">
                            Une commande spéciale ?
                        </h2>
                        <p className="text-[#6B5344] mb-8">
                            Contactez-nous pour vos événements, mariages ou coffrets personnalisés
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-3 bg-[#2c2420] text-white px-8 py-4 rounded-full hover:bg-[#3d322c] transition-colors text-sm font-medium"
                        >
                            Nous contacter
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Modal Produit */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={() => setSelectedProduct(null)}
                >
                    <div
                        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col md:flex-row">
                            {/* Image */}
                            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                                <img
                                    src={selectedProduct.image}
                                    alt={selectedProduct.name}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="absolute top-4 right-4 md:hidden bg-white/90 p-2 rounded-full"
                                >
                                    <X size={20} className="text-[#2c2420]" />
                                </button>
                            </div>

                            {/* Contenu */}
                            <div className="w-full md:w-1/2 p-6 md:p-8 relative">
                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="hidden md:block absolute top-6 right-6 text-[#6B5344] hover:text-[#2c2420] transition-colors"
                                >
                                    <X size={24} />
                                </button>

                                <span className="text-[#A18167] text-xs tracking-wide uppercase">
                                    {selectedProduct.category}
                                </span>

                                <h2 className="font-title text-2xl md:text-3xl font-semibold text-[#2c2420] mt-2 mb-4 pr-8">
                                    {selectedProduct.name}
                                </h2>

                                <div className="mb-6">
                                    <span className="text-3xl font-semibold text-[#2c2420]">
                                        {selectedProduct.price.toFixed(2)} €
                                    </span>
                                </div>

                                <p className="text-[#6B5344] leading-relaxed mb-6">
                                    {selectedProduct.longDescription}
                                </p>

                                <div className="bg-[#FAF7F2] p-4 rounded-xl">
                                    <p className="text-sm text-[#6B5344]">
                                        <span className="font-medium text-[#2c2420]">Fait maison</span> — Fabriqué artisanalement dans notre atelier à Nimy
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />

            <style jsx>{`
                @keyframes modal {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                .animate-modal {
                    animation: modal 0.2s ease-out;
                }

                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
}

export default ProductsPage;