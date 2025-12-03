"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
    User,
    Package,
    Heart,
    Settings,
    MapPin,
    CreditCard,
    Bell,
    Shield,
    Edit2,
    Truck,
    CheckCircle,
    Clock
} from "lucide-react";

// Mock user data
const userData = {
    name: "Samuel Kavulavu",
    email: "samuel.kavulavu@example.com",
    phone: "+254 712 345 678",
    avatar: "/images/avatar-placeholder.jpg",
    memberSince: "January 2024",
};

// Mock orders data
const ordersData = [
    {
        id: "ORD-2024-001",
        date: "Nov 28, 2024",
        status: "Delivered",
        total: 1899,
        items: 3,
        image: "/images/bed-frame.jpg",
    },
    {
        id: "ORD-2024-002",
        date: "Nov 15, 2024",
        status: "In Transit",
        total: 599,
        items: 1,
        image: "/images/chair.png",
    },
    {
        id: "ORD-2024-003",
        date: "Oct 30, 2024",
        status: "Processing",
        total: 249,
        items: 2,
        image: "/images/vase.png",
    },
];

// Mock saved items
const savedItems = [
    {
        id: 1,
        name: "Luxury King Bed Frame",
        price: 1899,
        image: "/images/bed-frame.jpg",
    },
    {
        id: 2,
        name: "Modern Nightstand",
        price: 349,
        image: "/images/nightstand.jpg",
    },
    {
        id: 3,
        name: "Elegant Table Lamp",
        price: 189,
        image: "/images/bedroom-lamp.jpg",
    },
    {
        id: 4,
        name: "Velvet Accent Chair",
        price: 599,
        image: "/images/chair.png",
    },
];

type TabType = "profile" | "orders" | "saved" | "settings";

export default function Account() {
    const [activeTab, setActiveTab] = useState<TabType>("profile");

    const tabs = [
        { id: "profile" as TabType, label: "Profile", icon: User },
        { id: "orders" as TabType, label: "Orders", icon: Package },
        { id: "saved" as TabType, label: "Saved Items", icon: Heart },
        { id: "settings" as TabType, label: "Settings", icon: Settings },
    ];

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "Delivered":
                return <CheckCircle className="h-5 w-5 text-green-600" />;
            case "In Transit":
                return <Truck className="h-5 w-5 text-blue-600" />;
            case "Processing":
                return <Clock className="h-5 w-5 text-amber-600" />;
            default:
                return <Package className="h-5 w-5 text-stone-600" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Delivered":
                return "bg-green-100 text-green-800";
            case "In Transit":
                return "bg-blue-100 text-blue-800";
            case "Processing":
                return "bg-amber-100 text-amber-800";
            default:
                return "bg-stone-100 text-stone-800";
        }
    };

    return (
        <div className="min-h-screen bg-stone-50 py-12">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-2xl shadow-sm p-8 mb-8"
                >
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                        <div className="relative">
                            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-stone-700 to-stone-900 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                                {userData.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <button className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow">
                                <Edit2 className="h-4 w-4 text-stone-700" />
                            </button>
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-3xl font-bold text-stone-900 mb-2">{userData.name}</h1>
                            <p className="text-stone-600 mb-1">{userData.email}</p>
                            <p className="text-stone-500 text-sm">Member since {userData.memberSince}</p>
                        </div>
                        <Button variant="outline" className="gap-2">
                            <Edit2 className="h-4 w-4" />
                            Edit Profile
                        </Button>
                    </div>
                </motion.div>

                {/* Tabs Navigation */}
                <div className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden">
                    <div className="flex flex-wrap border-b border-stone-200">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors relative ${activeTab === tab.id
                                        ? "text-stone-900 bg-stone-50"
                                        : "text-stone-600 hover:text-stone-900 hover:bg-stone-50/50"
                                        }`}
                                >
                                    <Icon className="h-5 w-5" />
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-stone-900"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Tab Content */}
                    <div className="p-8">
                        {/* Profile Tab */}
                        {activeTab === "profile" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <div>
                                    <h2 className="text-2xl font-bold text-stone-900 mb-6">Personal Information</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-stone-700">Full Name</label>
                                            <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
                                                {userData.name}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-stone-700">Email Address</label>
                                            <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
                                                {userData.email}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-stone-700">Phone Number</label>
                                            <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
                                                {userData.phone}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-stone-700">Member Since</label>
                                            <div className="p-4 bg-stone-50 rounded-lg border border-stone-200">
                                                {userData.memberSince}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-stone-200">
                                    <h3 className="text-xl font-bold text-stone-900 mb-4">Quick Actions</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <button className="flex items-center gap-3 p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors">
                                            <MapPin className="h-5 w-5 text-stone-700" />
                                            <span className="font-medium text-stone-900">Manage Addresses</span>
                                        </button>
                                        <button className="flex items-center gap-3 p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors">
                                            <CreditCard className="h-5 w-5 text-stone-700" />
                                            <span className="font-medium text-stone-900">Payment Methods</span>
                                        </button>
                                        <button className="flex items-center gap-3 p-4 bg-stone-50 rounded-lg hover:bg-stone-100 transition-colors">
                                            <Shield className="h-5 w-5 text-stone-700" />
                                            <span className="font-medium text-stone-900">Security Settings</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === "orders" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <h2 className="text-2xl font-bold text-stone-900 mb-6">Order History</h2>
                                {ordersData.map((order, index) => (
                                    <motion.div
                                        key={order.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        className="border border-stone-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                                    >
                                        <div className="flex flex-col md:flex-row gap-6">
                                            <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                                                <Image
                                                    src={order.image}
                                                    alt="Order item"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                                                    <div>
                                                        <h3 className="font-bold text-stone-900 mb-1">Order {order.id}</h3>
                                                        <p className="text-sm text-stone-600">{order.date} • {order.items} items</p>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-2 md:mt-0">
                                                        {getStatusIcon(order.status)}
                                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                                    <p className="text-lg font-bold text-stone-900">KSh {order.total.toLocaleString()}</p>
                                                    <div className="flex gap-3 mt-3 md:mt-0">
                                                        <Button variant="outline" size="sm">View Details</Button>
                                                        <Button size="sm">Track Order</Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}

                        {/* Saved Items Tab */}
                        {activeTab === "saved" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h2 className="text-2xl font-bold text-stone-900 mb-6">Saved Items</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {savedItems.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3, delay: index * 0.1 }}
                                            className="group bg-white border border-stone-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                                        >
                                            <div className="relative h-48 bg-stone-100">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                                <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition-colors">
                                                    <Heart className="h-4 w-4 text-red-500 fill-red-500" />
                                                </button>
                                            </div>
                                            <div className="p-4">
                                                <h3 className="font-semibold text-stone-900 mb-2">{item.name}</h3>
                                                <p className="text-lg font-bold text-stone-900 mb-3">KSh {item.price.toLocaleString()}</p>
                                                <Button className="w-full" size="sm">Add to Cart</Button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === "settings" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-stone-900 mb-6">Account Settings</h2>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200">
                                        <div className="flex items-center gap-3">
                                            <Bell className="h-5 w-5 text-stone-700" />
                                            <div>
                                                <h3 className="font-semibold text-stone-900">Email Notifications</h3>
                                                <p className="text-sm text-stone-600">Receive updates about your orders</p>
                                            </div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-stone-900"></div>
                                        </label>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200">
                                        <div className="flex items-center gap-3">
                                            <Shield className="h-5 w-5 text-stone-700" />
                                            <div>
                                                <h3 className="font-semibold text-stone-900">Two-Factor Authentication</h3>
                                                <p className="text-sm text-stone-600">Add an extra layer of security</p>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm">Enable</Button>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-stone-50 rounded-lg border border-stone-200">
                                        <div className="flex items-center gap-3">
                                            <Bell className="h-5 w-5 text-stone-700" />
                                            <div>
                                                <h3 className="font-semibold text-stone-900">Marketing Emails</h3>
                                                <p className="text-sm text-stone-600">Get updates on new products and offers</p>
                                            </div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" />
                                            <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-stone-900"></div>
                                        </label>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-stone-200">
                                    <h3 className="text-xl font-bold text-stone-900 mb-4">Danger Zone</h3>
                                    <div className="space-y-3">
                                        <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                                            Delete Account
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
