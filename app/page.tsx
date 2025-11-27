import Header from '@/components/Header';
import HeroSection from "@/components/HeroSection";
import Products from "@/components/Products";
import Chef from "@/components/Chef";
import HeroSectionFinal from "@/components/HeroSectionFinal";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

export default function Home() {
    return (
        <main>
            <Header />
            {/* Reste de votre contenu */}
            <Chef/>
            <HeroSection/>
            <Products />
            <HeroSectionFinal/>
            <Testimonials/>
            <Footer/>
        </main>
    );
}