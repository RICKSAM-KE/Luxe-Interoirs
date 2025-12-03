"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative h-[90vh] w-full overflow-hidden bg-stone-900">
            <Image
                src="/images/hero.png"
                alt="Modern luxury living room"
                fill
                className="object-cover opacity-90"
                priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="container px-4 md:px-6">
                    <div className="max-w-2xl space-y-6 text-center mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl font-serif"
                        >
                            Elevate Your Living Space
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mx-auto max-w-[700px] text-lg text-stone-200 md:text-xl"
                        >
                            Discover our curated collection of premium furniture and decor designed to transform your home into a sanctuary.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex justify-center gap-4"
                        >
                            <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100">
                                Shop Collection
                            </Button>
                            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                                View Lookbook
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
