'use client';

function HeroSection() {
    return (
        <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
            {/* Background avec parallax */}
            <div
                className="absolute inset-0 bg-fixed bg-center bg-cover scale-105"
                style={{ backgroundImage: "url('/images/macarons.jpg')" }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#2c2420]/60" />

            {/* Contenu */}
            <div className="relative h-full flex flex-col items-center justify-center px-6 md:px-12 text-center">
                <p className="text-white/60 text-xs tracking-[0.3em] uppercase mb-6">
                    Notre philosophie
                </p>

                <h2 className="font-title text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl max-w-3xl leading-tight mb-10">
                    Chaque création raconte une histoire de passion et de tradition
                </h2>

                <a
                    href="/product"
                    className="inline-flex items-center gap-3 bg-white text-[#2c2420] px-8 py-4 rounded-full hover:bg-white/90 transition-all duration-300 text-sm font-medium"
                >
                    Découvrir nos produits
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </a>
            </div>
        </section>
    );
}

export default HeroSection;