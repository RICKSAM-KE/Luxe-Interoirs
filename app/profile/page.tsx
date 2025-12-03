"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { User, Mail, Phone, MapPin, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
    const { user } = useAuth();

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-stone-50 py-12">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-serif font-bold text-stone-900 mb-2">
                            My Profile
                        </h1>
                        <p className="text-stone-600">
                            Manage your account information and preferences
                        </p>
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 bg-stone-900 rounded-full flex items-center justify-center text-white text-4xl font-semibold">
                                    {user?.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-semibold text-stone-900 mb-1">
                                        {user?.name}
                                    </h2>
                                    <p className="text-stone-600">{user?.email}</p>
                                    {user?.role === "admin" && (
                                        <span className="inline-block mt-2 px-3 py-1 bg-stone-900 text-white text-xs rounded-full">
                                            Admin
                                        </span>
                                    )}
                                </div>
                            </div>
                            <Button variant="outline" className="gap-2">
                                <Edit className="h-4 w-4" />
                                Edit Profile
                            </Button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 pt-6 border-t">
                            <div className="flex items-start gap-3">
                                <Mail className="h-5 w-5 text-stone-400 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-stone-900">Email</p>
                                    <p className="text-stone-600">{user?.email}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="h-5 w-5 text-stone-400 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-stone-900">Phone</p>
                                    <p className="text-stone-600">
                                        {user?.phone || "Not provided"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Addresses Section */}
                    <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-semibold text-stone-900">
                                Saved Addresses
                            </h3>
                            <Button variant="outline" size="sm">
                                Add New Address
                            </Button>
                        </div>

                        <div className="text-center py-8 text-stone-500">
                            <MapPin className="h-12 w-12 mx-auto mb-3 text-stone-300" />
                            <p>No saved addresses yet</p>
                            <p className="text-sm mt-1">
                                Add an address to make checkout faster
                            </p>
                        </div>
                    </div>

                    {/* Account Actions */}
                    <div className="bg-white rounded-lg shadow-sm p-8">
                        <h3 className="text-xl font-semibold text-stone-900 mb-6">
                            Account Settings
                        </h3>

                        <div className="space-y-4">
                            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-stone-50 transition-colors border border-stone-200">
                                <p className="font-medium text-stone-900">Change Password</p>
                                <p className="text-sm text-stone-600">
                                    Update your password to keep your account secure
                                </p>
                            </button>

                            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-stone-50 transition-colors border border-stone-200">
                                <p className="font-medium text-stone-900">
                                    Email Preferences
                                </p>
                                <p className="text-sm text-stone-600">
                                    Manage your email notification settings
                                </p>
                            </button>

                            <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 transition-colors border border-red-200 text-red-600">
                                <p className="font-medium">Delete Account</p>
                                <p className="text-sm">
                                    Permanently delete your account and all data
                                </p>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
