"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
    redirectTo?: string;
}

export function ProtectedRoute({
    children,
    requireAdmin = false,
    redirectTo = "/",
}: ProtectedRouteProps) {
    const { user, loading, isAdmin } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                // Not authenticated, redirect to home
                router.push(redirectTo);
            } else if (requireAdmin && !isAdmin) {
                // Not an admin, redirect to home
                router.push(redirectTo);
            }
        }
    }, [user, loading, isAdmin, requireAdmin, redirectTo, router]);

    // Show loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-stone-900 border-r-transparent"></div>
                    <p className="mt-4 text-stone-600">Loading...</p>
                </div>
            </div>
        );
    }

    // Don't render if not authenticated or not authorized
    if (!user || (requireAdmin && !isAdmin)) {
        return null;
    }

    return <>{children}</>;
}
