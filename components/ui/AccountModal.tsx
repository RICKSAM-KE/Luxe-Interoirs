"use client";

import { X, User, Mail, Lock, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

interface AccountModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AccountModal({ isOpen, onClose }: AccountModalProps) {
    const { login, register, isAuthenticated, user, logout } = useAuth();
    const [isSignUp, setIsSignUp] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isSignUp) {
                await register(formData.name, formData.email, formData.password);
            } else {
                await login(formData.email, formData.password);
            }
            // Clear form
            setFormData({ name: "", email: "", password: "" });
            onClose();
        } catch (err: any) {
            setError(err.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        // Clear error when user starts typing
        if (error) setError("");
    };

    const handleLogout = () => {
        logout();
        onClose();
    };

    if (!isOpen) return null;

    // If user is already logged in, show account info
    if (isAuthenticated && user) {
        return (
            <>
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                    onClick={onClose}
                />

                {/* Modal */}
                <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white z-50 shadow-xl rounded-lg">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b">
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <h2 className="text-lg font-semibold">My Account</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Account Info */}
                    <div className="p-6 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center text-white text-2xl font-semibold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{user.name}</h3>
                                <p className="text-sm text-stone-600">{user.email}</p>
                                {user.role === "admin" && (
                                    <span className="inline-block mt-1 px-2 py-0.5 bg-stone-900 text-white text-xs rounded-full">
                                        Admin
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="pt-4 space-y-2">
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => {
                                    onClose();
                                    // Navigate to orders page
                                    window.location.href = "/orders";
                                }}
                            >
                                My Orders
                            </Button>
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => {
                                    onClose();
                                    // Navigate to profile page
                                    window.location.href = "/profile";
                                }}
                            >
                                Edit Profile
                            </Button>
                            {user.role === "admin" && (
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => {
                                        onClose();
                                        window.location.href = "/dashboard";
                                    }}
                                >
                                    Admin Dashboard
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t bg-stone-50">
                        <Button
                            variant="outline"
                            className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={handleLogout}
                        >
                            Sign Out
                        </Button>
                    </div>
                </div>
            </>
        );
    }

    // Login/Register form
    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white z-50 shadow-xl rounded-lg">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                    <div className="flex items-center gap-2">
                        <User className="h-5 w-5" />
                        <h2 className="text-lg font-semibold">
                            {isSignUp ? "Create Account" : "Sign In"}
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {isSignUp && (
                        <div>
                            <label className="block text-sm font-medium text-stone-700 mb-2">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="John Doe"
                                    className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent"
                                    required={isSignUp}
                                    disabled={loading}
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="you@example.com"
                                className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent"
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900 focus:border-transparent"
                                required
                                disabled={loading}
                                minLength={6}
                            />
                        </div>
                        {isSignUp && (
                            <p className="text-xs text-stone-500 mt-1">
                                Password must be at least 6 characters
                            </p>
                        )}
                    </div>

                    {!isSignUp && (
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    className="rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                                />
                                <span className="text-stone-600">Remember me</span>
                            </label>
                            <button
                                type="button"
                                className="text-stone-900 hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" disabled={loading}>
                        {loading ? (
                            <div className="flex items-center gap-2">
                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                <span>{isSignUp ? "Creating Account..." : "Signing In..."}</span>
                            </div>
                        ) : (
                            <span>{isSignUp ? "Create Account" : "Sign In"}</span>
                        )}
                    </Button>
                </form>

                {/* Footer */}
                <div className="p-6 border-t bg-stone-50 text-center">
                    <p className="text-sm text-stone-600">
                        {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                        <button
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setError("");
                                setFormData({ name: "", email: "", password: "" });
                            }}
                            className="text-stone-900 font-medium hover:underline"
                            disabled={loading}
                        >
                            {isSignUp ? "Sign In" : "Sign Up"}
                        </button>
                    </p>
                </div>
            </div>
        </>
    );
}
