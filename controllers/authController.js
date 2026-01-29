const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
// REGISTER logic
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Check karna ke user exist karta hai?
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Ghalat Email ya Password!" });
        }

        // 2. Password match karna
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Ghalat Email ya Password!" });
        }

        // 3. JWT Token generate karna
        const token = jwt.sign(
            { id: user._id, isAdmin: user.isAdmin }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' } // Token 1 din tak valid rahega
        );

        res.status(200).json({
            message: "Login Kamyab!",
            token: token,
            user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin }
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        let userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "User pehle se maujood hai!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();
        res.status(201).json({ message: "User account ban gaya!" });

    } catch (error) {
        res.status(500).json({ message: "Server mein masala hai", error: error.message });
    }
    
};