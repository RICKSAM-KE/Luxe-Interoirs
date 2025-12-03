"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Bed, Moon, Sparkles } from "lucide-react";

// Bedroom-specific products
const bedroomProducts = [
    {
        id: 201,
        name: "Luxury King Bed Frame",
        price: 1899,
        category: "Bedroom Furniture",
        image: "/images/bed-frame.jpg",
    },
    {
        id: 202,
        name: "Premium Mattress Set",
        price: 1299,
        category: "Bedroom Furniture",
        image: "/images/bedding.jpg",
    },
    {
        id: 203,
        name: "Modern Nightstand",
        price: 349,
        category: "Bedroom Furniture",
        image: "/images/nightstand.jpg",
    },
    {
        id: 204,
        name: "Elegant Table Lamp",
        price: 189,
        category: "Lighting",
        image: "/images/bedroom-lamp.jpg",
    },
    {
        id: 205,
        name: "Velvet Accent Chair",
        price: 599,
        category: "Seating",
        image: "/images/chair.png",
    },
    {
        id: 206,
        name: "Decorative Wall Mirror",
        price: 279,
        category: "Decor",
        image: "/images/wall-mirror.jpg",
    },
    {
        id: 207,
        name: "Luxury Bedding Set",
        price: 449,
        category: "Textiles",
        image: "/images/bedding.jpg",
    },
    {
        id: 208,
        name: "Modern Wardrobe",
        price: 1599,
        category: "Storage",
        image: "/images/wardrobe.jpg",
    },
];

const features = [
    {
        icon: Bed,
        title: "Comfort First",
        description: "Premium furniture designed for ultimate relaxation and restful sleep",
    },
    {
        icon: Moon,
        title: "Tranquil Ambiance",
        description: "Create a peaceful sanctuary with our curated bedroom collections",
    },
    {
        icon: Sparkles,
        title: "Timeless Design",
        description: "Elegant pieces that blend style with functionality",
    },
];

export default function BedroomPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[70vh] w-full overflow-hidden bg-stone-900">
                <Image
                    src="/images/bed-frame.jpg"
                    alt="Elegant Bedroom"
                    fill
                    className="object-cover opacity-80"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="max-w-2xl space-y-6 text-center mx-auto">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl font-serif"
                            >
                                Your Dream Bedroom
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="mx-auto max-w-[700px] text-lg text-stone-200 md:text-xl"
                            >
                                Create your perfect sanctuary with our collection of luxurious bedroom furniture and decor designed for comfort and style.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="flex justify-center gap-4"
                            >
                                <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                    Shop Bedroom Collection
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                    Design Ideas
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
                            Bedroom Collection
                        </h2>
                        <p className="max-w-[700px] text-stone-500 md:text-xl/relaxed">
                            Transform your bedroom into a luxurious retreat with our carefully curated selection of premium furniture and accessories.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {bedroomProducts.map((product) => (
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
                                Design Your Perfect Sleep Space
                            </h2>
                            <p className="text-stone-600 text-lg">
                                From minimalist modern to classic elegance, our bedroom collections offer endless possibilities to express your personal style while ensuring maximum comfort.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Premium materials for lasting quality</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Customizable options to fit your space</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 h-5 w-5 rounded-full bg-stone-900 flex items-center justify-center flex-shrink-0">
                                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-stone-700">Expert design consultation available</span>
                                </li>
                            </ul>
                            <Button size="lg" className="mt-6">
                                Explore Bedroom Styles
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
                                src="/images/bedding.jpg"
                                alt="Bedroom Design Inspiration"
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
                            Ready to Transform Your Bedroom?
                        </h2>
                        <p className="max-w-[600px] text-stone-300 md:text-lg">
                            Let our interior design experts help you create the bedroom of your dreams. Book a free consultation today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                Book Consultation
                            </Button>
                            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                View Catalog
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
