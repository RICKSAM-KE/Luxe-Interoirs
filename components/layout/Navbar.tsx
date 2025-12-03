"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { SearchModal } from "@/components/ui/SearchModal";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { AccountModal } from "@/components/ui/AccountModal";
import { useState } from "react";

export function Navbar() {
    const { totalItems } = useCart();
    const { user, isAuthenticated } = useAuth();
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-stone-100 bg-white/80 backdrop-blur-md">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-6 md:gap-10">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="font-serif text-2xl font-bold tracking-tight text-stone-900">
                                Luxe Interiors
                            </span>
                        </Link>
                        <nav className="hidden md:flex gap-6">
                            <Link
                                href="/Livingroom"
                                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
                            >
                                Living Room
                            </Link>
                            <Link
                                href="/Bedroom"
                                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
                            >
                                Bedroom
                            </Link>
                            <Link
                                href="/Dining"
                                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
                            >
                                Dining
                            </Link>
                            <Link
                                href="/Decor"
                                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
                            >
                                Decor
                            </Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="w-9 px-0"
                                onClick={() => setIsSearchOpen(true)}
                            >
                                <Search className="h-5 w-5" />
                                <span className="sr-only">Search</span>
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className={isAuthenticated ? "gap-2" : "w-9 px-0"}
                                onClick={() => setIsAccountOpen(true)}
                            >
                                <User className="h-5 w-5" />
                                {isAuthenticated && user && (
                                    <span className="hidden lg:inline text-sm font-medium">
                                        {user.name.split(" ")[0]}
                                    </span>
                                )}
                                <span className="sr-only">Account</span>
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="w-9 px-0 relative"
                                onClick={() => setIsCartOpen(true)}
                            >
                                <ShoppingBag className="h-5 w-5" />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                        {totalItems}
                                    </span>
                                )}
                                <span className="sr-only">Cart</span>
                            </Button>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="md:hidden w-9 px-0"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Menu</span>
                        </Button>
                    </div>
                </div>
            </header>

            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
            <AccountModal isOpen={isAccountOpen} onClose={() => setIsAccountOpen(false)} />
        </>
    );
}
