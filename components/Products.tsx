'use client';

import Image from 'next/image';

interface Product {
    id: number;
    image: string;
    alt: string;
}

function Products() {
    const products: Product[] = [
        { id: 1, image: '/images/img6.jpg', alt: 'Tablette de chocolat noir' },
        { id: 2, image: '/images/img3.jpg', alt: 'Tablette de chocolat blanc' },
        { id: 3, image: '/images/img7.jpg', alt: 'Tablette de chocolat au lait' },
        { id: 4, image: '/images/img5.jpg', alt: 'Pralines assorties' },
    ];

    return (
        <section className="bg-[#faf8f5] py-24 md:py-32">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

                {/* En-tête */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
                    <div className="max-w-xl">
                        <p className="text-[#8b7355] text-xs tracking-[0.2em] uppercase font-medium mb-4">
                            Nos créations
                        </p>
                        <h2 className="font-title text-[#2c2420] text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
                            L'art du chocolat artisanal
                        </h2>
                    </div>
                    <p className="text-[#5c4d42] text-base md:text-lg leading-relaxed max-w-md lg:text-right">
                        Des textures fines, des saveurs authentiques et un savoir-faire qui révèle toute la richesse du cacao.
                    </p>
                </div>

                {/* Grille de produits */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
                    {products.map((product) => (
                        <div key={product.id} className="group">
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white">
                                <Image
                                    src={product.image}
                                    alt={product.alt}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-[#2c2420]/10">
                    <p className="text-[#5c4d42] text-base max-w-md">
                        Ingrédients sélectionnés avec rigueur, travail soigné, recherche du goût parfait.
                    </p>
                    <a
                        href="/product"
                        className="inline-flex items-center gap-3 bg-[#2c2420] text-white px-8 py-4 rounded-full hover:bg-[#3d322c] transition-colors duration-300 text-sm font-medium whitespace-nowrap"
                    >
                        Voir toutes nos créations
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Products;