const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { addProduct, getProducts, updateProduct, deleteProduct } = require('../controllers/productController');
const upload = require('../middleware/uploadMiddleware');
// Sab products dekh sakte hain (No protection)
router.get('/', getProducts);

// Sirf Logged-in Admin hi product add kar sakta hai
router.post('/add', protect, admin, addProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);
router.post('/add', protect, admin, upload.single('image'), addProduct);
module.exports = router;