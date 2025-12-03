import { ProductCard } from "@/components/ui/ProductCard";
import { products } from "@/lib/data";

export function ProductGrid() {
    return (
        <section className="py-16 md:py-24">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl font-serif">
                        New Arrivals
                    </h2>
                    <p className="max-w-[700px] text-stone-500 md:text-xl/relaxed">
                        Explore our latest additions, crafted with elegance and functionality in mind.
                    </p>
                </div>
                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
