const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // Check karna ke Header mein Token hai ya nahi
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1]; // Token alag karna
            const decoded = jwt.verify(token, process.env.JWT_SECRET); // Token verify karna

            // User ka data request mein save karna (password ke baghair)
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } catch (error) {
            res.status(401).json({ message: "Token sahi nahi hai, Authorization failed!" });
        }
    }

    if (!token) {
        res.status(401).json({ message: "Token nahi mila, Login karein!" });
    }
};

// Admin check karne ke liye extra guard
const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(403).json({ message: "Sirf Admin ye kaam kar sakta hai!" });
    }
};

module.exports = { protect, admin };