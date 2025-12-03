"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    TrendingUp,
    DollarSign,
    AlertCircle,
    ArrowUp,
    ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock dashboard data
const dashboardStats = {
    revenue: {
        total: 2847500,
        change: 12.5,
        trend: "up",
    },
    orders: {
        total: 1248,
        change: 8.2,
        trend: "up",
    },
    products: {
        total: 156,
        lowStock: 12,
    },
    users: {
        total: 3421,
        new: 89,
    },
};

const recentOrders = [
    {
        id: "ORD-2024-001",
        customer: "John Doe",
        total: 1899,
        status: "Processing",
        date: "2024-12-01",
    },
    {
        id: "ORD-2024-002",
        customer: "Jane Smith",
        total: 599,
        status: "Shipped",
        date: "2024-12-01",
    },
    {
        id: "ORD-2024-003",
        customer: "Mike Johnson",
        total: 249,
        status: "Delivered",
        date: "2024-11-30",
    },
];

const topProducts = [
    { name: "Luxury King Bed Frame", sold: 45, revenue: 85455 },
    { name: "Velvet Accent Chair", sold: 78, revenue: 46722 },
    { name: "Modern Nightstand", sold: 62, revenue: 21638 },
    { name: "Elegant Table Lamp", sold: 91, revenue: 17199 },
];

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("overview");

    const StatCard = ({ icon: Icon, title, value, change, trend, subtitle }: any) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm p-6 border border-stone-200"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-stone-900 rounded-lg">
                    <Icon className="h-6 w-6 text-white" />
                </div>
                {change && (
                    <div className={`flex items-center gap-1 text-sm font-medium ${trend === "up" ? "text-green-600" : "text-red-600"
                        }`}>
                        {trend === "up" ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                        {change}%
                    </div>
                )}
            </div>
            <h3 className="text-stone-600 text-sm font-medium mb-1">{title}</h3>
            <p className="text-3xl font-bold text-stone-900">{value}</p>
            {subtitle && <p className="text-sm text-stone-500 mt-2">{subtitle}</p>}
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-stone-50">
            {/* Header */}
            <div className="bg-white border-b border-stone-200">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-stone-900">Admin Dashboard</h1>
                            <p className="text-stone-600 mt-1">Welcome back, Admin</p>
                        </div>
                        <Button>
                            <Package className="h-4 w-4 mr-2" />
                            Add Product
                        </Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        icon={DollarSign}
                        title="Total Revenue"
                        value={`KSh ${(dashboardStats.revenue.total / 1000).toFixed(1)}K`}
                        change={dashboardStats.revenue.change}
                        trend={dashboardStats.revenue.trend}
                    />
                    <StatCard
                        icon={ShoppingCart}
                        title="Total Orders"
                        value={dashboardStats.orders.total.toLocaleString()}
                        change={dashboardStats.orders.change}
                        trend={dashboardStats.orders.trend}
                    />
                    <StatCard
                        icon={Package}
                        title="Products"
                        value={dashboardStats.products.total}
                        subtitle={`${dashboardStats.products.lowStock} low stock`}
                    />
                    <StatCard
                        icon={Users}
                        title="Total Users"
                        value={dashboardStats.users.total.toLocaleString()}
                        subtitle={`${dashboardStats.users.new} new this month`}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Orders */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-xl shadow-sm border border-stone-200"
                    >
                        <div className="p-6 border-b border-stone-200">
                            <h2 className="text-xl font-bold text-stone-900">Recent Orders</h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {recentOrders.map((order, index) => (
                                    <div
                                        key={order.id}
                                        className="flex items-center justify-between p-4 bg-stone-50 rounded-lg"
                                    >
                                        <div>
                                            <p className="font-semibold text-stone-900">{order.id}</p>
                                            <p className="text-sm text-stone-600">{order.customer}</p>
                                            <p className="text-xs text-stone-500">{order.date}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-stone-900">
                                                KSh {order.total.toLocaleString()}
                                            </p>
                                            <span
                                                className={`inline-block px-2 py-1 text-xs rounded-full ${order.status === "Delivered"
                                                    ? "bg-green-100 text-green-800"
                                                    : order.status === "Shipped"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-amber-100 text-amber-800"
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full mt-4">
                                View All Orders
                            </Button>
                        </div>
                    </motion.div>

                    {/* Top Products */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-xl shadow-sm border border-stone-200"
                    >
                        <div className="p-6 border-b border-stone-200">
                            <h2 className="text-xl font-bold text-stone-900">Top Selling Products</h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {topProducts.map((product, index) => (
                                    <div key={index} className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <p className="font-semibold text-stone-900">{product.name}</p>
                                            <p className="text-sm text-stone-600">{product.sold} units sold</p>
                                        </div>
                                        <p className="font-bold text-stone-900">
                                            KSh {product.revenue.toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full mt-4">
                                View All Products
                            </Button>
                        </div>
                    </motion.div>
                </div>

                {/* Low Stock Alert */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-6"
                >
                    <div className="flex items-start gap-4">
                        <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                            <h3 className="font-bold text-amber-900 mb-1">Low Stock Alert</h3>
                            <p className="text-amber-800">
                                {dashboardStats.products.lowStock} products are running low on stock.
                                Review inventory and restock soon.
                            </p>
                        </div>
                        <Button variant="outline" className="border-amber-600 text-amber-900 hover:bg-amber-100">
                            View Items
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
