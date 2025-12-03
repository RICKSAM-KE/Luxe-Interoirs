"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    Search,
    Filter,
    Plus,
    Edit2,
    Trash2,
    Eye,
    Package,
} from "lucide-react";

// Mock products data
const productsData = [
    {
        id: 1,
        name: "Luxury King Bed Frame",
        category: "Bedroom",
        price: 1899,
        stock: 15,
        status: "active",
        image: "/images/bed-frame.jpg",
        sku: "BED-001",
    },
    {
        id: 2,
        name: "Velvet Accent Chair",
        category: "Living Room",
        price: 599,
        stock: 8,
        status: "active",
        image: "/images/chair.png",
        sku: "CHR-001",
    },
    {
        id: 3,
        name: "Modern Nightstand",
        category: "Bedroom",
        price: 349,
        stock: 3,
        status: "low_stock",
        image: "/images/nightstand.jpg",
        sku: "NST-001",
    },
    {
        id: 4,
        name: "Elegant Table Lamp",
        category: "Lighting",
        price: 189,
        stock: 25,
        status: "active",
        image: "/images/bedroom-lamp.jpg",
        sku: "LMP-001",
    },
];

export default function ProductsManagement() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const getStatusBadge = (status: string, stock: number) => {
        if (stock === 0) {
            return <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">Out of Stock</span>;
        }
        if (stock < 5) {
            return <span className="px-2 py-1 text-xs rounded-full bg-amber-100 text-amber-800">Low Stock</span>;
        }
        return <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">In Stock</span>;
    };

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Header */}
            <div className="bg-white border-b border-stone-200">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-stone-900">Products Management</h1>
                            <p className="text-stone-600 mt-1">Manage your product inventory</p>
                        </div>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add New Product
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                {/* Filters */}
                <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-stone-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900"
                            />
                        </div>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900"
                        >
                            <option value="all">All Categories</option>
                            <option value="bedroom">Bedroom</option>
                            <option value="living">Living Room</option>
                            <option value="dining">Dining</option>
                            <option value="decor">Decor</option>
                        </select>
                        <Button variant="outline">
                            <Filter className="h-4 w-4 mr-2" />
                            More Filters
                        </Button>
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-stone-50 border-b border-stone-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Product</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">SKU</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Category</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Price</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Stock</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Status</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200">
                                {productsData.map((product, index) => (
                                    <motion.tr
                                        key={product.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-stone-50"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-stone-100">
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <span className="font-medium text-stone-900">{product.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-stone-600">{product.sku}</td>
                                        <td className="px-6 py-4 text-stone-600">{product.category}</td>
                                        <td className="px-6 py-4 font-semibold text-stone-900">
                                            KSh {product.price.toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-stone-600">{product.stock}</td>
                                        <td className="px-6 py-4">{getStatusBadge(product.status, product.stock)}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button className="p-2 hover:bg-stone-100 rounded-lg transition-colors">
                                                    <Eye className="h-4 w-4 text-stone-600" />
                                                </button>
                                                <button className="p-2 hover:bg-stone-100 rounded-lg transition-colors">
                                                    <Edit2 className="h-4 w-4 text-stone-600" />
                                                </button>
                                                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                                    <Trash2 className="h-4 w-4 text-red-600" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="px-6 py-4 border-t border-stone-200 flex items-center justify-between">
                        <p className="text-sm text-stone-600">Showing 1 to 4 of 156 products</p>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">Previous</Button>
                            <Button variant="outline" size="sm">Next</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
