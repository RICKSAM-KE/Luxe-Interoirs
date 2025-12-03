"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";

export default function OrdersPage() {
    const { user } = useAuth();

    // Mock orders data - replace with actual API call
    const orders = [
        {
            id: "ORD-001",
            date: "2024-12-01",
            total: 2499,
            status: "delivered",
            items: 3,
        },
        {
            id: "ORD-002",
            date: "2024-12-02",
            total: 1299,
            status: "processing",
            items: 2,
        },
        {
            id: "ORD-003",
            date: "2024-12-03",
            total: 549,
            status: "pending",
            items: 1,
        },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "delivered":
                return <CheckCircle className="h-5 w-5 text-green-600" />;
            case "processing":
                return <Clock className="h-5 w-5 text-blue-600" />;
            case "pending":
                return <Clock className="h-5 w-5 text-yellow-600" />;
            case "cancelled":
                return <XCircle className="h-5 w-5 text-red-600" />;
            default:
                return <Package className="h-5 w-5 text-stone-600" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-800";
            case "processing":
                return "bg-blue-100 text-blue-800";
            case "pending":
                return "bg-yellow-100 text-yellow-800";
            case "cancelled":
                return "bg-red-100 text-red-800";
            default:
                return "bg-stone-100 text-stone-800";
        }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-stone-50 py-12">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-serif font-bold text-stone-900 mb-2">
                            My Orders
                        </h1>
                        <p className="text-stone-600">
                            Welcome back, {user?.name}! Here are your recent orders.
                        </p>
                    </div>

                    {/* Orders List */}
                    <div className="space-y-4">
                        {orders.length === 0 ? (
                            <div className="bg-white rounded-lg p-12 text-center">
                                <Package className="h-16 w-16 text-stone-300 mx-auto mb-4" />
                                <h3 className="text-lg font-semibold text-stone-900 mb-2">
                                    No orders yet
                                </h3>
                                <p className="text-stone-600 mb-6">
                                    Start shopping to see your orders here
                                </p>
                                <a
                                    href="/"
                                    className="inline-block px-6 py-3 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors"
                                >
                                    Start Shopping
                                </a>
                            </div>
                        ) : (
                            orders.map((order) => (
                                <div
                                    key={order.id}
                                    className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="font-semibold text-lg text-stone-900">
                                                Order {order.id}
                                            </h3>
                                            <p className="text-sm text-stone-600">
                                                Placed on {new Date(order.date).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(order.status)}
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                                    order.status
                                                )}`}
                                            >
                                                {order.status.charAt(0).toUpperCase() +
                                                    order.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t">
                                        <div className="text-sm text-stone-600">
                                            {order.items} {order.items === 1 ? "item" : "items"}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <p className="text-sm text-stone-600">Total</p>
                                                <p className="text-lg font-semibold text-stone-900">
                                                    ${order.total.toFixed(2)}
                                                </p>
                                            </div>
                                            <button className="px-4 py-2 border border-stone-300 rounded-lg hover:bg-stone-50 transition-colors text-sm font-medium">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
