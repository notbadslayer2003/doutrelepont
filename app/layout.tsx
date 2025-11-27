import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const clashdisplay = localFont({
    src: "../public/fonts/ClashDisplay-Variable.woff2",
    variable: "--font-clashdisplay",
    weight: "100 900",
    display: "swap",
});

const satoshi = localFont({
    src: "../public/fonts/Satoshi-Variable.woff2",
    variable: "--font-satoshi",
    weight: "100 900",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Mon App",
    description: "Avec Chillax et Satoshi",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className={`${clashdisplay.variable} ${satoshi.variable}`}>
        <body className="antialiased">{children}</body>
        </html>
    );
}
