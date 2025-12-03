"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Palette, Sparkles, Heart } from "lucide-react";

// Decor-specific products
const decorProducts = [
    {
        id: 401,
        name: "Ceramic Vase Collection",
        price: 129,
        category: "Decorative Accents",
        image: "/images/vase.png",
    },
    {
        id: 402,
        name: "Abstract Wall Art",
        price: 349,
        category: "Wall Art",
        image: "/images/hero.png",
    },
    {
        id: 403,
        name: "Decorative Mirrors",
        price: 279,
        category: "Wall Decor",
        image: "/images/wall-mirror.jpg",
    },
    {
        id: 404,
        name: "Scented Candle Set",
        price: 89,
        category: "Home Fragrance",
        image: "/images/vase.png",
    },
    {
        id: 405,
        name: "Throw Blankets",
        price: 149,
        category: "Textiles",
        image: "/images/bedding.jpg",
    },
    {
        id: 406,
        name: "Decorative Bowls",
        price: 99,
        category: "Tabletop Decor",
        image: "/images/dinnerware.png",
    },
    {
        id: 407,
        name: "Picture Frames Set",
        price: 119,
        category: "Wall Decor",
        image: "/images/wall-mirror.jpg",
    },
    {
        id: 408,
        name: "Decorative Pillows",
        price: 79,
        category: "Soft Furnishings",
        image: "/images/bedding.jpg",
    },
];

const features = [
    {
        icon: Palette,
        title: "Curated Collections",
        description: "Handpicked decor pieces that add character to any space",
    },
    {
        icon: Sparkles,
        title: "Unique Designs",
        description: "Exclusive items you won't find anywhere else",
    },
    {
        icon: Heart,
        title: "Personal Touch",
        description: "Transform your house into a home with meaningful accents",
    },
];

export default function DecorPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[70vh] w-full overflow-hidden bg-stone-900">
                <Image
                    src="/images/vase.png"
                    alt="Beautiful Home Decor"
                    fill
                    className="object-cover opacity-70"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/85 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="max-w-2xl space-y-6 text-center mx-auto">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-serif"
                            >
                                Decor That Inspires
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="mx-auto max-w-[700px] text-lg text-stone-200 md:text-xl"
                            >
                                Add the finishing touches to your home with our carefully selected collection of decorative accents and accessories.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="flex justify-center gap-4"
                            >
                                <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                    Shop Decor
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                    Get Inspired
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 md:py-24 bg-stone-50">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="p-3 rounded-full bg-stone-900 text-white">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-semibold text-stone-900">{feature.title}</h3>
                                <p className="text-stone-600">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="py-16 md:py-24">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                        <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl font-serif">
                            Decorative Accents
                        </h2>
                        <p className="max-w-[700px] text-stone-500 md:text-xl/relaxed">
                            Explore our collection of unique decorative pieces designed to add personality and charm to every room.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {decorProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Inspiration Section */}
            <section className="py-16 md:py-24 bg-gradient-to-b from-stone-50 to-white">
                <div className="container px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl font-serif">
                                Style Your Space
                            </h2>
                            <p className="text-stone-600 text-lg">
                                From minimalist accents to bold statement pieces, our decor collection helps you express your unique style and create spaces that feel authentically you.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Artisan-crafted pieces with attention to detail</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Sustainable and eco-friendly materials</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Mix and match for endless possibilities</span>
                                </li>
                            </ul>
                            <Button size="lg" className="mt-6">
                                Explore All Decor
                            </Button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl"
                        >
                            <Image
                                src="/images/vase.png"
                                alt="Decor Inspiration"
                                fill
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-16 md:py-24 bg-stone-900 text-white">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-6 text-center">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-serif">
                            Need Styling Advice?
                        </h2>
                        <p className="max-w-[600px] text-stone-300 md:text-lg">
                            Our interior styling experts can help you select the perfect decorative pieces to complement your space.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                Book a Styling Session
                            </Button>
                            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                Browse Lookbook
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
