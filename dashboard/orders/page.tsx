"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    Search,
    Filter,
    Download,
    Eye,
    Package,
    Truck,
    CheckCircle,
} from "lucide-react";

// Mock orders data
const ordersData = [
    {
        id: "ORD-2024-001",
        customer: "John Doe",
        email: "john@example.com",
        total: 1899,
        status: "processing",
        items: 3,
        date: "2024-12-01",
        payment: "Completed",
    },
    {
        id: "ORD-2024-002",
        customer: "Jane Smith",
        email: "jane@example.com",
        total: 599,
        status: "shipped",
        items: 1,
        date: "2024-12-01",
        payment: "Completed",
    },
    {
        id: "ORD-2024-003",
        customer: "Mike Johnson",
        email: "mike@example.com",
        total: 249,
        status: "delivered",
        items: 2,
        date: "2024-11-30",
        payment: "Completed",
    },
    {
        id: "ORD-2024-004",
        customer: "Sarah Williams",
        email: "sarah@example.com",
        total: 1299,
        status: "pending",
        items: 4,
        date: "2024-11-30",
        payment: "Pending",
    },
];

export default function OrdersManagement() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const getStatusBadge = (status: string) => {
        const styles = {
            pending: "bg-amber-100 text-amber-800",
            processing: "bg-blue-100 text-blue-800",
            shipped: "bg-purple-100 text-purple-800",
            delivered: "bg-green-100 text-green-800",
            cancelled: "bg-red-100 text-red-800",
        };
        return (
            <span className={`px-3 py-1 text-xs rounded-full font-medium ${styles[status as keyof typeof styles]}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "pending":
                return <Package className="h-5 w-5 text-amber-600" />;
            case "processing":
                return <Package className="h-5 w-5 text-blue-600" />;
            case "shipped":
                return <Truck className="h-5 w-5 text-purple-600" />;
            case "delivered":
                return <CheckCircle className="h-5 w-5 text-green-600" />;
            default:
                return <Package className="h-5 w-5 text-stone-600" />;
        }
    };

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Header */}
            <div className="bg-white border-b border-stone-200">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-stone-900">Orders Management</h1>
                            <p className="text-stone-600 mt-1">Track and manage customer orders</p>
                        </div>
                        <Button variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Export Orders
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Package className="h-5 w-5 text-amber-600" />
                            <span className="text-sm font-medium text-stone-600">Pending</span>
                        </div>
                        <p className="text-2xl font-bold text-stone-900">24</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Package className="h-5 w-5 text-blue-600" />
                            <span className="text-sm font-medium text-stone-600">Processing</span>
                        </div>
                        <p className="text-2xl font-bold text-stone-900">156</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <Truck className="h-5 w-5 text-purple-600" />
                            <span className="text-sm font-medium text-stone-600">Shipped</span>
                        </div>
                        <p className="text-2xl font-bold text-stone-900">89</p>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
                        <div className="flex items-center gap-3 mb-2">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                            <span className="text-sm font-medium text-stone-600">Delivered</span>
                        </div>
                        <p className="text-2xl font-bold text-stone-900">979</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-stone-400" />
                            <input
                                type="text"
                                placeholder="Search by order ID or customer..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900"
                            />
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-stone-900"
                        >
                            <option value="all">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                        </select>
                        <Button variant="outline">
                            <Filter className="h-4 w-4 mr-2" />
                            More Filters
                        </Button>
                    </div>
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {ordersData.map((order, index) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-xl shadow-sm border border-stone-200 p-6"
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-stone-50 rounded-lg">
                                        {getStatusIcon(order.status)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-bold text-stone-900">{order.id}</h3>
                                            {getStatusBadge(order.status)}
                                        </div>
                                        <p className="text-stone-600">{order.customer}</p>
                                        <p className="text-sm text-stone-500">{order.email}</p>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-stone-600">
                                            <span>{order.items} items</span>
                                            <span>•</span>
                                            <span>{order.date}</span>
                                            <span>•</span>
                                            <span>Payment: {order.payment}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm text-stone-600 mb-1">Total</p>
                                        <p className="text-2xl font-bold text-stone-900">
                                            KSh {order.total.toLocaleString()}
                                        </p>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Eye className="h-4 w-4 mr-2" />
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-6 flex items-center justify-between">
                    <p className="text-sm text-stone-600">Showing 1 to 4 of 1,248 orders</p>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">Previous</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
