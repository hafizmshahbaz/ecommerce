const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes'); // 1. Import lazmi hai
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

dotenv.config();
const app = express();
app.use('/uploads', express.static('uploads'));
app.use(express.json()); // Body parse karne ke liye
// 2. Routes ko use karna (Ye line check karein)
app.use('/api/auth', authRoutes); 
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Hogaya!"))
    .catch((err) => console.log("❌ Error: ", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});