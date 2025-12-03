"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
}

export function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm transition-all hover:shadow-md">
            <div className="aspect-square relative overflow-hidden bg-stone-100">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-4 right-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Button
                        size="sm"
                        className="rounded-full h-10 w-10 p-0 shadow-lg"
                        onClick={handleAddToCart}
                    >
                        <ShoppingBag className="h-4 w-4" />
                        <span className="sr-only">Add to cart</span>
                    </Button>
                </div>
            </div>
            <div className="p-4">
                <p className="text-sm text-stone-500">{product.category}</p>
                <h3 className="mt-1 text-lg font-medium text-stone-900">{product.name}</h3>
                <p className="mt-1 font-semibold text-stone-900">${product.price}</p>
            </div>
        </div>
    );
}
