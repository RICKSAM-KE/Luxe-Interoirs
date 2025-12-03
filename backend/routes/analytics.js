const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics
// @access  Private/Admin
router.get('/dashboard', protect, authorize('admin'), async (req, res) => {
    try {
        // Get date range (default: last 30 days)
        const days = parseInt(req.query.days) || 30;
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        // Total revenue
        const revenueData = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate },
                    'paymentInfo.status': 'completed'
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: '$pricing.total' },
                    count: { $sum: 1 }
                }
            }
        ]);

        const revenue = revenueData[0] || { total: 0, count: 0 };

        // Order statistics
        const orderStats = await Order.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        // Top selling products
        const topProducts = await Order.aggregate([
            { $match: { createdAt: { $gte: startDate } } },
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$items.product',
                    totalSold: { $sum: '$items.quantity' },
                    revenue: { $sum: '$items.subtotal' }
                }
            },
            { $sort: { totalSold: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: 'products',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'product'
                }
            },
            { $unwind: '$product' }
        ]);

        // Revenue by day
        const dailyRevenue = await Order.aggregate([
            {
                $match: {
                    createdAt: { $gte: startDate },
                    'paymentInfo.status': 'completed'
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
                    },
                    revenue: { $sum: '$pricing.total' },
                    orders: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // User statistics
        const totalUsers = await User.countDocuments();
        const newUsers = await User.countDocuments({
            createdAt: { $gte: startDate }
        });

        // Product statistics
        const totalProducts = await Product.countDocuments({ isActive: true });
        const lowStockProducts = await Product.countDocuments({
            isActive: true,
            stock: { $lt: 10 }
        });

        res.json({
            success: true,
            data: {
                revenue: {
                    total: revenue.total,
                    orderCount: revenue.count,
                    average: revenue.count > 0 ? revenue.total / revenue.count : 0
                },
                orders: {
                    total: orderStats.reduce((sum, stat) => sum + stat.count, 0),
                    byStatus: orderStats
                },
                products: {
                    total: totalProducts,
                    lowStock: lowStockProducts,
                    topSelling: topProducts
                },
                users: {
                    total: totalUsers,
                    new: newUsers
                },
                charts: {
                    dailyRevenue
                }
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// @route   GET /api/analytics/sales
// @desc    Get sales analytics
// @access  Private/Admin
router.get('/sales', protect, authorize('admin'), async (req, res) => {
    try {
        const { period = 'month' } = req.query;

        let groupBy;
        switch (period) {
            case 'day':
                groupBy = { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } };
                break;
            case 'week':
                groupBy = { $week: '$createdAt' };
                break;
            case 'month':
                groupBy = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
                break;
            default:
                groupBy = { $dateToString: { format: '%Y-%m', date: '$createdAt' } };
        }

        const salesData = await Order.aggregate([
            {
                $match: { 'paymentInfo.status': 'completed' }
            },
            {
                $group: {
                    _id: groupBy,
                    revenue: { $sum: '$pricing.total' },
                    orders: { $sum: 1 },
                    items: { $sum: { $size: '$items' } }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json({ success: true, data: salesData });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

module.exports = router;
