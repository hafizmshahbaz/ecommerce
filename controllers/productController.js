const Product = require('../models/Product');

// Add Product Logic
exports.addProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;
        
        // Agar file upload hui hai toh uska path save karo, warna empty string
        const imagePath = req.file ? req.file.path : "";

        const product = new Product({
            name, 
            description, 
            price, 
            category, 
            stock,
            image: imagePath // Nayi field
        });

        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(500).json({ message: "Product add nahi ho saka", error: error.message });
    }
};

// Get All Products (Sub dekh saktay hain)
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
// Product Update karne ke liye
exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Isse updated data wapas milta hai
        );
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ message: "Update nahi ho saka", error: error.message });
    }
};

// Product Delete karne ke liye
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product delete hogaya!" });
    } catch (error) {
        res.status(500).json({ message: "Delete nahi ho saka", error: error.message });
    }
};