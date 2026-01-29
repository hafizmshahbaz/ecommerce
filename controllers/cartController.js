const Cart = require('../models/Cart');

// 1. Add to Cart Logic
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user.id; // Ye humein 'protect' middleware se milega

        // Check karein ke kya is user ka cart pehle se bana hua hai?
        let cart = await Cart.findOne({ userId });

        if (cart) {
            // Agar cart hai, toh check karein kya product pehle se hai?
            const itemIndex = cart.products.findIndex(p => p.productId == productId);

            if (itemIndex > -1) {
                // Agar product hai, toh quantity plus kar do
                cart.products[itemIndex].quantity += quantity;
            } else {
                // Agar naya product hai, toh list mein add kar do
                cart.products.push({ productId, quantity });
            }
            cart = await cart.save();
            return res.status(200).json(cart);
        } else {
            // Agar cart nahi hai, toh naya cart banao
            const newCart = new Cart({
                userId,
                products: [{ productId, quantity }]
            });
            const savedCart = await newCart.save();
            return res.status(201).json(savedCart);
        }
    } catch (error) {
        res.status(500).json({ message: "Cart mein add nahi ho saka", error: error.message });
    }
};

// 2. Get User Cart (Sirf apna cart dekhne ke liye)
exports.getCart = async (req, res) => {
    try {
        // .populate se humein product ki details (naam, price) bhi mil jayengi
        const cart = await Cart.findOne({ userId: req.user.id }).populate('products.productId');
        if (!cart) return res.status(404).json({ message: "Cart khali hai" });
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};