"use client";

import { X, Search } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// All products from all categories
const allProducts = [
    // Bedroom
    { id: 201, name: "Luxury King Bed Frame", price: 1899, category: "Bedroom Furniture", image: "/images/bed-frame.jpg" },
    { id: 202, name: "Premium Mattress Set", price: 1299, category: "Bedroom Furniture", image: "/images/bedding.jpg" },
    { id: 203, name: "Modern Nightstand", price: 349, category: "Bedroom Furniture", image: "/images/nightstand.jpg" },
    { id: 204, name: "Elegant Table Lamp", price: 189, category: "Lighting", image: "/images/bedroom-lamp.jpg" },
    { id: 205, name: "Velvet Accent Chair", price: 599, category: "Seating", image: "/images/chair.png" },
    { id: 206, name: "Decorative Wall Mirror", price: 279, category: "Decor", image: "/images/wall-mirror.jpg" },
    // Dining
    { id: 101, name: "Modern Dining Table", price: 1299, category: "Dining Furniture", image: "/images/hero.png" },
    { id: 102, name: "Elegant Dining Chairs Set", price: 899, category: "Dining Furniture", image: "/images/dining-chairs.png" },
    { id: 103, name: "Crystal Chandelier", price: 549, category: "Lighting", image: "/images/chandelier.png" },
    { id: 104, name: "Ceramic Dinnerware Set", price: 189, category: "Tableware", image: "/images/dinnerware.png" },
    // Living Room
    { id: 301, name: "Modern Sectional Sofa", price: 2499, category: "Living Room Furniture", image: "/images/chair.png" },
    { id: 302, name: "Coffee Table Set", price: 799, category: "Living Room Furniture", image: "/images/hero.png" },
    // Decor
    { id: 401, name: "Ceramic Vase Collection", price: 129, category: "Decorative Accents", image: "/images/vase.png" },
    { id: 402, name: "Abstract Wall Art", price: 349, category: "Wall Art", image: "/images/hero.png" },
];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [results, setResults] = useState(allProducts);
    const { addToCart } = useCart();

    useEffect(() => {
        if (searchQuery.trim() === "") {
            setResults(allProducts);
        } else {
            const filtered = allProducts.filter(
                (product) =>
                    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    product.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setResults(filtered);
        }
    }, [searchQuery]);

    useEffect(() => {
        if (isOpen) {
            setSearchQuery("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50 transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white z-50 shadow-xl rounded-b-lg max-h-[80vh] flex flex-col">
                {/* Header */}
                <div className="flex items-center gap-4 p-6 border-b">
                    <Search className="h-5 w-5 text-stone-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="flex-1 outline-none text-lg"
                        autoFocus
                    />
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Results */}
                <div className="flex-1 overflow-y-auto p-6">
                    {results.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-stone-500">No products found</p>
                            <p className="text-sm text-stone-400 mt-2">Try a different search term</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {results.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex gap-4 p-4 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer"
                                    onClick={() => {
                                        addToCart(product);
                                        onClose();
                                    }}
                                >
                                    <div className="relative w-20 h-20 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-sm truncate">{product.name}</h3>
                                        <p className="text-xs text-stone-500 mt-1">{product.category}</p>
                                        <p className="text-sm font-semibold mt-2">${product.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer hint */}
                <div className="p-4 border-t bg-stone-50 text-center">
                    <p className="text-xs text-stone-500">
                        Click on a product to add it to your cart
                    </p>
                </div>
            </div>
        </>
    );
}
