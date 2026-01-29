const Order = require('../models/Order');
const Product = require('../models/Product');

exports.getDashboardStats = async (req, res) => {
    try {
        // 1. Total Sales calculate karna (Sari orders ka sum)
        const salesData = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: "$totalPrice" },
                    totalOrders: { $sum: 1 }
                }
            }
        ]);

        // 2. Out of stock products dhundna (Jinka stock 0 hai)
        const outOfStock = await Product.countDocuments({ stock: 0 });

        // 3. Sab products ki list jo out of stock hain
        const outOfStockList = await Product.find({ stock: 0 }).select('name category');

        res.json({
            totalSales: salesData.length > 0 ? salesData[0].totalSales : 0,
            totalOrders: salesData.length > 0 ? salesData[0].totalOrders : 0,
            outOfStockCount: outOfStock,
            outOfStockProducts: outOfStockList
        });

    } catch (error) {
        res.status(500).json({ message: "Stats nikalne mein masala hua", error: error.message });
    }
};