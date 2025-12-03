"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Sofa, Lightbulb, Home } from "lucide-react";

// Living room-specific products
const livingroomProducts = [
    {
        id: 301,
        name: "Modern Sectional Sofa",
        price: 2499,
        category: "Living Room Furniture",
        image: "/images/chair.png",
    },
    {
        id: 302,
        name: "Coffee Table Set",
        price: 799,
        category: "Living Room Furniture",
        image: "/images/hero.png",
    },
    {
        id: 303,
        name: "Floor Lamp",
        price: 299,
        category: "Lighting",
        image: "/images/bedroom-lamp.jpg",
    },
    {
        id: 304,
        name: "Decorative Throw Pillows",
        price: 89,
        category: "Decor",
        image: "/images/vase.png",
    },
    {
        id: 305,
        name: "Area Rug",
        price: 549,
        category: "Textiles",
        image: "/images/bedding.jpg",
    },
    {
        id: 306,
        name: "TV Console",
        price: 899,
        category: "Storage",
        image: "/images/wardrobe.jpg",
    },
];

const features = [
    {
        icon: Sofa,
        title: "Comfort & Style",
        description: "Luxurious furniture designed for relaxation and entertaining",
    },
    {
        icon: Lightbulb,
        title: "Smart Lighting",
        description: "Illuminate your space with our curated lighting solutions",
    },
    {
        icon: Home,
        title: "Complete Sets",
        description: "Coordinated collections for a cohesive living room design",
    },
];

export default function LivingroomPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[70vh] w-full overflow-hidden bg-stone-900">
                <Image
                    src="/images/outdoor.png"
                    alt="Modern Living Room"
                    fill
                    className="object-cover opacity-75"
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
                                Elevate Your Living Space
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="mx-auto max-w-[700px] text-lg text-stone-200 md:text-xl"
                            >
                                Create a welcoming atmosphere with our curated collection of modern living room furniture and decor.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="flex justify-center gap-4"
                            >
                                <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                    Shop Living Room
                                </Button>
                                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                    Browse Styles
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
                            Living Room Collection
                        </h2>
                        <p className="max-w-[700px] text-stone-500 md:text-xl/relaxed">
                            Discover furniture and decor that transforms your living room into a stylish and comfortable retreat.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {livingroomProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="py-16 md:py-24 bg-stone-900 text-white">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-6 text-center">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-serif">
                            Design Your Dream Living Room
                        </h2>
                        <p className="max-w-[600px] text-stone-300 md:text-lg">
                            Our design experts are ready to help you create a living space that reflects your unique style and personality.
                        </p>
                        <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                            Get Design Help
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
