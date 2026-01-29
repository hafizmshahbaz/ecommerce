const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.placeOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { address } = req.body;

        // 1. User ka Cart dhundo
        const cart = await Cart.findOne({ userId }).populate('products.productId');
        if (!cart || cart.products.length === 0) {
            return res.status(400).json({ message: "Cart khali hai, order nahi ban sakta" });
        }

        let total = 0;
        const orderItems = [];

        // 2. Stock check karo aur Order items tayyar karo
        for (let item of cart.products) {
            if (item.productId.stock < item.quantity) {
                return res.status(400).json({ message: `${item.productId.name} ka itna stock nahi hai!` });
            }

            total += item.productId.price * item.quantity;
            
            orderItems.push({
                productId: item.productId._id,
                quantity: item.quantity,
                price: item.productId.price
            });

            // 3. Stock kam karo (Decrement)
            await Product.findByIdAndUpdate(item.productId._id, {
                $inc: { stock: -item.quantity }
            });
        }

        // 4. Order save karo database mein
        const newOrder = new Order({
            userId,
            products: orderItems,
            totalPrice: total,
            address
        });

        const savedOrder = await newOrder.save();

        // 5. Order hone ke baad Cart khali kar do
        await Cart.findOneAndDelete({ userId });

        res.status(201).json({ message: "Order Place Hogaya!", order: savedOrder });

    } catch (error) {
        res.status(500).json({ message: "Order fail hogaya", error: error.message });
    }
};

// User apne orders dekh sakay
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error: error.message });
    }
};