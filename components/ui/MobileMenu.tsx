"use client";

import { X } from "lucide-react";
import Link from "next/link";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-40 transition-opacity md:hidden"
                onClick={onClose}
            />

            {/* Menu */}
            <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 flex flex-col md:hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="font-serif text-xl font-bold">Menu</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 p-6">
                    <div className="space-y-4">
                        <Link
                            href="/"
                            onClick={onClose}
                            className="block text-lg font-medium text-stone-900 hover:text-stone-600 transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            href="/Livingroom"
                            onClick={onClose}
                            className="block text-lg font-medium text-stone-900 hover:text-stone-600 transition-colors"
                        >
                            Living Room
                        </Link>
                        <Link
                            href="/Bedroom"
                            onClick={onClose}
                            className="block text-lg font-medium text-stone-900 hover:text-stone-600 transition-colors"
                        >
                            Bedroom
                        </Link>
                        <Link
                            href="/Dining"
                            onClick={onClose}
                            className="block text-lg font-medium text-stone-900 hover:text-stone-600 transition-colors"
                        >
                            Dining
                        </Link>
                        <Link
                            href="/Decor"
                            onClick={onClose}
                            className="block text-lg font-medium text-stone-900 hover:text-stone-600 transition-colors"
                        >
                            Decor
                        </Link>
                    </div>
                </nav>

                {/* Footer */}
                <div className="p-6 border-t">
                    <p className="text-sm text-stone-500">Luxe Interiors</p>
                    <p className="text-xs text-stone-400 mt-1">Premium Home Decor</p>
                </div>
            </div>
        </>
    );
}
